"""LAIMA — scripts/catalog.py + research/raw/*.jpg → src/data/catalog.json + public/images/{p,ed}/*.webp

Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Product photos are cut to 2:3 (cards / gallery); editorial photos keep their native ratio.
Existing WebPs are kept (raw frames can be deleted after a build). Delete a WebP to re-export it.
"""
import json
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
import catalog  # noqa: E402

RAW = os.path.join(ROOT, "research", "raw")
OUT_P = os.path.join(ROOT, "public", "images", "p")
OUT_ED = os.path.join(ROOT, "public", "images", "ed")
os.makedirs(OUT_P, exist_ok=True)
os.makedirs(OUT_ED, exist_ok=True)
FOCUS = getattr(catalog, "FOCUS", {})


def crop_ratio(im, ratio, fy=0.42):
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio)
    y = max(0, min(h - nh, round((h - nh) * fy)))
    return im.crop((0, y, w, y + nh))


missing = []
sizes_ed = {}


def export(pid, out_dir, ratio, max_w, q):
    dst = os.path.join(out_dir, f"{pid}.webp")
    if os.path.exists(dst):
        if ratio is None:
            sizes_ed[pid] = Image.open(dst).size
        return True
    src = os.path.join(RAW, f"{pid}.jpg")
    if not os.path.exists(src):
        missing.append(pid)
        return False
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if ratio:
        im = crop_ratio(im, ratio, FOCUS.get(pid, 0.42))
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(dst, "WEBP", quality=q, method=6)
    if ratio is None:
        sizes_ed[pid] = im.size
    return True


t2 = lambda pair: {"ru": pair[0], "kz": pair[1]}  # noqa: E731

products = []
for p in catalog.PRODUCTS:
    assert p["slug"].isascii(), p["slug"]
    assert p["fabric"] in catalog.FABRICS, p["fabric"]
    colors = []
    for cid, ru, kz, hexv, photos in p["colors"]:
        ok = [x for x in photos if export(x, OUT_P, 2 / 3, 900, 84)]
        colors.append({"id": cid, "name": {"ru": ru, "kz": kz}, "hex": hexv, "photos": ok})
    parts = [{"id": i, "name": {"ru": ru, "kz": kz}, "price": pr, "old": None, "sizes": sz} for (i, ru, kz, pr, sz) in p.get("parts", [])]
    products.append(
        {
            "slug": p["slug"],
            "cat": p["cat"],
            "fabric": p["fabric"],
            "name": t2(p["name"]),
            "price": p["price"],
            "old": p.get("old"),
            "sale": False,
            "parts": parts,
            "sizes": p["sizes"],
            "lead": t2(p["lead"]),
            "details": [t2(d) for d in p["details"]],
            "colors": colors,
            "photos": [x for c in colors for x in c["photos"]],
            "source": p["source"],
            "date": p["date"],
            "isNew": p.get("new", False),
        }
    )

for pid in catalog.ED:
    export(pid, OUT_ED, None, 1200, 82)

slugs = [p["slug"] for p in products]
assert len(slugs) == len(set(slugs)), "duplicate slug"
os.makedirs(os.path.join(ROOT, "src", "data"), exist_ok=True)
fabrics = {k: {"ru": v[0], "kz": v[1]} for k, v in catalog.FABRICS.items()}
with open(os.path.join(ROOT, "src", "data", "catalog.json"), "w", encoding="utf-8") as f:
    json.dump({"products": products, "fabrics": fabrics, "ed": {k: list(v) for k, v in sizes_ed.items()}}, f, ensure_ascii=False, indent=1)

print(f"{len(products)} products, {sum(len(p['photos']) for p in products)} photos, {len(sizes_ed)} editorial")
if missing:
    print("MISSING:", " ".join(sorted(set(missing))))
