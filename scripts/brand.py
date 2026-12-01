"""LAIMA — favicon (icon.png), apple-icon.png and the link preview ([lang]/opengraph-image.jpg).
Mark = their avatar: the «Laima» script in plum on blush. Preview: three frames of the velvet campaign + the logo.
Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/brand.py"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, "src", "app")
LOGO = Image.open(os.path.join(ROOT, "public", "brand", "laima.png")).convert("RGBA")
PLUM = (79, 53, 67)
BLUSH = (244, 227, 226)


def logo(width, color):
    a = LOGO.resize((width, round(width * LOGO.height / LOGO.width)), Image.LANCZOS).split()[3]
    im = Image.new("RGBA", a.size, color + (255,))
    im.putalpha(a)
    return im


def mark(size):
    s = size * 4
    im = Image.new("RGBA", (s, s), BLUSH + (255,))
    lg = logo(round(s * 0.86), PLUM)
    im.alpha_composite(lg, ((s - lg.width) // 2, (s - lg.height) // 2 + round(s * 0.02)))
    return im.resize((size, size), Image.LANCZOS)


mark(64).save(os.path.join(APP, "icon.png"))
mark(180).convert("RGB").save(os.path.join(APP, "apple-icon.png"))

og = Image.new("RGB", (1200, 630), (255, 255, 255))
for i, fid in enumerate(["DcqMhjWiDCe_8", "DcqMhjWiDCe_5", "DcqMhjWiDCe_3"]):
    ph = Image.open(os.path.join(ROOT, "public", "images", "ed", f"{fid}.webp")).convert("RGB")
    k = max(400 / ph.width, 630 / ph.height)
    ph = ph.resize((round(ph.width * k), round(ph.height * k)), Image.LANCZOS)
    x, y = (ph.width - 400) // 2, round((ph.height - 630) * 0.25)
    og.paste(ph.crop((x, y, x + 400, y + 630)), (i * 400, 0))
og = Image.alpha_composite(og.convert("RGBA"), Image.new("RGBA", (1200, 630), (20, 12, 16, 110)))
lg = logo(560, (255, 255, 255))
og.alpha_composite(lg, ((1200 - lg.width) // 2, 170))
f = ImageFont.truetype("/System/Library/Fonts/HelveticaNeue.ttc", 22, index=0)
d = ImageDraw.Draw(og)
text = "MADE IN KAZAKHSTAN  ·  ALMATY"
x = 600 - sum(d.textlength(c, font=f) + 5 for c in text) / 2
for c in text:
    d.text((x, 470), c, font=f, fill=(255, 255, 255, 255))
    x += d.textlength(c, font=f) + 5
og.convert("RGB").save(os.path.join(APP, "[lang]", "opengraph-image.jpg"), quality=86)
print("ok")
