#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

python - "$@" <<'PY'
from pathlib import Path
import json
import os
import re
import subprocess
import sys
from tempfile import TemporaryDirectory

from PIL import Image

here = Path.cwd()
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
        height, overflow, missing, *sections = map(int, report.split(","))
        if overflow or missing:
            raise SystemExit(f"Layout check failed. Overflow: {overflow}, missing images: {missing}")
        return height, sections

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
const [height, overflow, missing] = report.split(",").map(Number);
if (overflow || missing) throw Error(report);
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
        height, sections = dimensions(report[2])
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
        return image, height, sections

    try:
        markup = run_chrome("--dump-dom", "--window-size=750,900", page + "?measure").stdout
        report = re.search(rb'data-render="([0-9,]+)"', markup)
        if not report:
            raise RuntimeError("Chrome did not report the layout dimensions.")
        height, sections = dimensions(report[1].decode("ascii"))
        png = directory / "ad.png"
        run_chrome(f"--window-size=750,{height}", "--screenshot=" + png.as_posix(), page)
        with Image.open(png) as screenshot:
            if screenshot.size != (1500, height * 2):
                raise RuntimeError(f"Unexpected screenshot dimensions: {screenshot.size}")
            image = screenshot.convert("RGB")
    except (OSError, subprocess.SubprocessError, RuntimeError):
        print("Standalone Chrome unavailable. Rendering with ego-browser.", flush=True)
        image, height, sections = capture_in_ego()

    if len(sections) != 3 or sections[0] != 0:
        raise SystemExit(f"Expected three ad parts starting at 0. Got {sections}.")
    bounds = list(zip(sections, [*sections[1:], height]))
    heights = [bottom - top for top, bottom in bounds]
    if any(not 0 < part_height <= 4300 for part_height in heights):
        raise SystemExit(f"Each part must be 1–4300 px high. Got {heights}.")

    for index, ((top, bottom), part_height) in enumerate(zip(bounds, heights), 1):
        part = image.crop((0, top * 2, 1500, bottom * 2))
        half = part.resize((750, part_height), Image.Resampling.LANCZOS)
        part.save(directory / f"pause-ad-{index}@2x.jpg", quality=94, subsampling=0, optimize=True)
        half.save(directory / f"pause-ad-{index}.jpg", quality=93, subsampling=0, optimize=True)
        if "--review" in sys.argv:
            depth = min(560, part_height)
            half.crop((0, 0, 750, depth)).save(here / f".review-{index}-top.jpg", quality=92)
            half.crop((0, part_height - depth, 750, part_height)).save(
                here / f".review-{index}-bottom.jpg", quality=92
            )
    for output in directory.glob("pause-ad-*.jpg"):
        output.replace(here / output.name)

for index, part_height in enumerate(heights, 1):
    print(f"Part {index}: 750 x {part_height}, 1500 x {part_height * 2}")
PY
