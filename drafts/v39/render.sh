#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

python - "$@" <<'PY'
from pathlib import Path
import json
import os
import re
from shutil import copyfile
import subprocess
import sys
from tempfile import TemporaryDirectory

from PIL import Image

here = Path.cwd()
output_dir = here
chrome = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")
page = (here / "ad.html").as_uri()

with TemporaryDirectory(prefix=".render-", dir=here) as temp:
    directory = Path(temp)
    common = [
        str(chrome), "--headless=new", "--disable-gpu", "--in-process-gpu", "--no-sandbox", "--no-first-run",
        "--disable-background-networking", "--hide-scrollbars",
        "--force-device-scale-factor=2", "--virtual-time-budget=5000",
        "--user-data-dir=" + (directory / "profile").as_posix(),
    ]

    def run_chrome(*args):
        return subprocess.run([*common, *args], capture_output=True, check=True, timeout=18)

    def dimensions(report):
        height, overflow, missing, missing_fonts, *cuts = map(int, report.split(","))
        if overflow or missing or missing_fonts:
            raise SystemExit(f"Layout check failed. Overflow: {overflow}, missing images: {missing}, missing fonts: {missing_fonts}")
        return height, cuts

    def capture_in_ego():
        # The approved browser can render locally when standalone Chrome cannot start.
        space = os.environ.get("PAUSE_AD_REVIEW_SPACE")
        choice = f"await taskSpace({int(space)})" if space else 'await taskSpace("Pause Studio JPG export")'
        module = directory / "capture.mjs"
        module.write_text(f"const task = {choice};\nconst url = {json.dumps(page + '?measure')};\n" + r"""
const fs = await import("node:fs/promises");
const page = task.page("p1");
await page.cdp("Emulation.setDeviceMetricsOverride", {width:750,height:900,deviceScaleFactor:2,mobile:false});
await page.goto(url);
await page.waitForLoadState();
const report = await page.evaluate(async () => {
  await document.fonts.ready;
  return document.body.dataset.render;
});
const [height, overflow, missing, missingFonts] = report.split(",").map(Number);
if (overflow || missing || missingFonts) throw Error(report);
for (let y = 0; y < height; y += 880) {
  const {data} = await page.cdp("Page.captureScreenshot", {
    format:"png", captureBeyondViewport:true, fromSurface:true,
    clip:{x:0,y,width:750,height:Math.min(880,height-y),scale:1}
  });
  const name = "slice-" + String(y).padStart(5, "0") + ".png";
  await fs.writeFile(new URL(name, import.meta.url), Buffer.from(data,"base64"));
}
console.log("PAUSE_RENDER " + task.spaceId + " " + report);
""", encoding="utf-8")
        result = subprocess.run(
            ["ego-browser", "nodejs", "-e", f"await import('{module.as_uri()}')"],
            capture_output=True, check=True, text=True, encoding="utf-8", timeout=60,
        )
        report = re.search(r"PAUSE_RENDER (\d+) ([0-9,]+)", result.stdout)
        if not report:
            raise SystemExit(result.stdout + result.stderr)
        if not space:
            subprocess.run(["ego-browser", "nodejs", "-e",
                            f"await (await taskSpace({report[1]})).finish({{ keep: [] }})"],
                           check=True, timeout=20)
        height, cuts = dimensions(report[2])
        image = Image.new("RGB", (1500, height * 2))
        top = 0
        for path in sorted(directory.glob("slice-*.png")):
            with Image.open(path) as tile:
                if tile.width != 1500:
                    raise SystemExit(f"Unexpected slice width: {tile.width}")
                image.paste(tile.convert("RGB"), (0, top))
                top += tile.height
        if top != image.height:
            raise SystemExit(f"Unexpected combined image height: {top}")
        return image, height, cuts

    try:
        markup = run_chrome("--dump-dom", "--window-size=750,900", page + "?measure").stdout
        report = re.search(rb'data-render="([0-9,]+)"', markup)
        if not report:
            raise RuntimeError("Chrome did not report the layout dimensions.")
        height, cuts = dimensions(report[1].decode("ascii"))
        png = directory / "ad.png"
        run_chrome(f"--window-size=750,{height}", "--screenshot=" + png.as_posix(), page)
        with Image.open(png) as screenshot:
            if screenshot.size != (1500, height * 2):
                raise RuntimeError(f"Unexpected screenshot dimensions: {screenshot.size}")
            image = screenshot.convert("RGB")
    except (OSError, subprocess.SubprocessError, RuntimeError):
        print("Standalone Chrome unavailable. Rendering with ego-browser.", flush=True)
        image, height, cuts = capture_in_ego()

    if len(cuts) != 2 or not 0 < cuts[0] < cuts[1] < height:
        raise SystemExit(f"Expected two ordered cuts within the poster. Got {cuts}.")
    bounds = list(zip([0, *cuts], [*cuts, height]))
    heights = [bottom - top for top, bottom in bounds]
    if any(not 0 < part_height <= 4300 for part_height in heights):
        raise SystemExit(f"Each part must be 1–4300 px high. Got {heights}.")

    for cut in cuts:
        band = image.crop((0, 2 * (cut - 8), 1500, 2 * (cut + 8)))
        if any(low != high for low, high in band.getextrema()):
            raise SystemExit(f"Cut at {cut}px must be centered in a solid background gap.")

    combined = Image.new("RGB", (750, height))
    for index, ((top, bottom), part_height) in enumerate(zip(bounds, heights), 1):
        part = image.crop((0, top * 2, 1500, bottom * 2))
        half = part.resize((750, part_height), Image.Resampling.LANCZOS)
        output = directory / f"pause-ad-{index}.jpg"
        half.save(output, quality=93, subsampling=0, optimize=True)
        with Image.open(output) as upload:
            combined.paste(upload, (0, top))
        if "--review" in sys.argv:
            depth = min(560, part_height)
            half.resize((300, round(part_height * 300 / 750)), Image.Resampling.LANCZOS).save(
                here / f".review-{index}-300.jpg", quality=93, subsampling=0
            )
            half.crop((0, 0, 750, depth)).save(here / f".review-{index}-top.jpg", quality=92)
            half.crop((0, part_height - depth, 750, part_height)).save(
                here / f".review-{index}-bottom.jpg", quality=92
            )
    for cut in cuts:
        band = combined.crop((0, cut - 8, combined.width, cut + 8))
        if any(low != high for low, high in band.getextrema()):
            raise SystemExit(f"Exported JPEGs do not match across cut at {cut}px.")
    combined.save(directory / "pause-ad-all.jpg", quality=95, subsampling=0, optimize=True)

    if "--review" in sys.argv:
        with Image.open(directory / "pause-ad-all.jpg") as full:
            full.resize((300, round(height * 300 / 750)), Image.Resampling.LANCZOS).save(
                here / ".review-300.jpg", quality=93, subsampling=0
            )

    output_dir.mkdir(exist_ok=True)
    for output in directory.glob("pause-ad-*.jpg"):
        copyfile(output, output_dir / output.name)

for index, part_height in enumerate(heights, 1):
    top, bottom = bounds[index - 1]
    print(f"Part {index}: 750 x {part_height}, y={top}–{bottom}px")
print(f"Combined: 750 x {height}")
PY
