"""Share images (1200x630 JPG) for the /work/ pages. Called by build.mjs; needs Python with Pillow and fonttools.
Usage: python build_og.py <spec.json>
spec.json: [{"id": ..., "title": ..., "src": "assets/img/....webp"}, ...]  ->  assets/og/<id>.jpg
The picture sits centered on the site's dark background with the title in IBM Plex Sans along the bottom.
"""
import io, json, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent
W, H = 1200, 630
BG, LINE, TEXT, MUTED, ACCENT = (14, 17, 21), (38, 48, 58), (231, 236, 239), (138, 151, 163), (79, 209, 232)
PAD = 48
IMG_BOX = (PAD, 40, W - PAD, 430)   # picture area
MAX_BYTES = 300_000


def font(name, size):
    """Load a self-hosted woff2 subset as a TrueType font Pillow can use."""
    f = TTFont(ROOT / "assets" / "fonts" / name)
    f.flavor = None
    buf = io.BytesIO(); f.save(buf); buf.seek(0)
    return ImageFont.truetype(buf, size)


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if draw.textlength(t, font=fnt) <= width or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    lines.append(cur)
    return lines


def render(item):
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    src = Image.open(ROOT / item["src"]).convert("RGB")
    bw, bh = IMG_BOX[2] - IMG_BOX[0], IMG_BOX[3] - IMG_BOX[1]
    k = min(bw / src.width, bh / src.height, 1.0 if src.width >= 700 else 2.0)  # avoid heavy upscaling
    pic = src.resize((max(1, round(src.width * k)), max(1, round(src.height * k))), Image.LANCZOS)
    x = IMG_BOX[0] + (bw - pic.width) // 2
    y = IMG_BOX[1] + (bh - pic.height) // 2
    im.paste(pic, (x, y))
    d.rectangle([x - 1, y - 1, x + pic.width, y + pic.height], outline=LINE)
    # title along the bottom: largest size that fits in two lines
    tw = W - 2 * PAD - 24
    for size in (46, 42, 38, 34, 30):
        f = font("IBMPlexSans-Bold.woff2", size)
        lines = wrap(d, item["title"], f, tw)
        if len(lines) <= 2:
            break
    lines = lines[:2]
    lh = round(size * 1.18)
    ty = 458 + (2 - len(lines)) * lh // 2
    d.rectangle([PAD, ty + 6, PAD + 4, ty + lh * len(lines) - 6], fill=ACCENT)
    for i, ln in enumerate(lines):
        d.text((PAD + 24, ty + i * lh), ln, font=f, fill=TEXT)
    m = font("IBMPlexMono-Medium.woff2", 20)
    d.text((PAD + 24, 584), "ADITYA PHADNIS", font=m, fill=ACCENT)
    tag = "ADITYAPHADNIS.COM"
    d.text((W - PAD - d.textlength(tag, font=m), 584), tag, font=m, fill=MUTED)
    out = ROOT / "assets" / "og" / f"{item['id']}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    for q in (86, 80, 74, 68, 60):
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= MAX_BYTES:
            break
    data = buf.getvalue()
    if not out.exists() or out.read_bytes() != data:   # leave unchanged files untouched
        out.write_bytes(data)
    return out.name, len(data)


if __name__ == "__main__":
    spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf8"))
    for it in spec:
        name, n = render(it)
        print(f"  og/{name} {n // 1024} KB")
