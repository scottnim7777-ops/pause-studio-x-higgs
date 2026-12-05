python -I -X utf8 build.py && "/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --force-device-scale-factor=2 --window-size=750,8000 --virtual-time-budget=8000 --screenshot="$(cygpath -w "$PWD")\raw.png" "file:///$(cygpath -m "$PWD")/ad.html" >/dev/null 2>&1; python -I -c "
from PIL import Image
im=Image.open('raw.png').convert('RGB');w,h=im.size;px=im.load()
from PIL import ImageChops
y=ImageChops.difference(im,Image.new('RGB',im.size,px[0,h-1])).point(lambda v:255 if v>6 else 0).getbbox()[3]-1
H=y+1+220
out=Image.new('RGB',(w,H),px[0,h-1]);out.paste(im.crop((0,0,w,y+1)),(0,0))
out.save('pause-ad-long.jpg',quality=90)
s=out.resize((750,H//2),Image.LANCZOS);s.save('pause-ad-long-750.jpg',quality=92);print(s.size)
cols=3;ch=-(-s.size[1]//cols);sh=Image.new('RGB',(375*cols,ch//2),'white')
for c in range(cols):sh.paste(s.crop((0,c*ch,750,min((c+1)*ch,s.size[1]))).resize((375,ch//2)),(c*375,0))
sh.save('prev.jpg',quality=88)
"
