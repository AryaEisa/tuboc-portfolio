# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

w, h = 1200, 630
bg = (15, 23, 42)  # #0f172a
accent = (59, 130, 246)
text_color = (236, 245, 255)

img = Image.new('RGB', (w, h), bg)
draw = ImageDraw.Draw(img)

headline = "Platsen där idéer möter kompetens"
sub = "TUBOC"

font_paths = [
    "C:/Windows/Fonts/arialbd.ttf",
    "C:/Windows/Fonts/segoeuib.ttf",
]
font_head = font_sub = None
for fp in font_paths:
    if Path(fp).exists():
        font_head = ImageFont.truetype(fp, 62)
        font_sub = ImageFont.truetype(fp, 32)
        break
if font_head is None:
    font_head = ImageFont.load_default()
    font_sub = ImageFont.load_default()

head_box = draw.textbbox((0, 0), headline, font=font_head)
sub_box = draw.textbbox((0, 0), sub, font=font_sub)
head_w, head_h = head_box[2] - head_box[0], head_box[3] - head_box[1]
sub_w, sub_h = sub_box[2] - sub_box[0], sub_box[3] - sub_box[1]

center_x = w // 2
start_y = h // 2 - head_h // 2

draw.text((center_x - sub_w // 2, start_y - 60), sub, fill=accent, font=font_sub)
draw.text((center_x - head_w // 2, start_y), headline, fill=text_color, font=font_head)

draw.rectangle([40, h - 110, 240, h - 70], fill=(24, 131, 202))
draw.rectangle([40, h - 70, 300, h - 50], fill=(16, 185, 129))

out_path = Path('public/og-image.jpg')
out_path.parent.mkdir(parents=True, exist_ok=True)
img.save(out_path, format='JPEG', quality=90)
print(f"Wrote {out_path.resolve()} ({out_path.stat().st_size} bytes)")
