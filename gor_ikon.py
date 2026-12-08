#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Blickfånget: terrakotta-ruta med en bildram som motiv
(ram + sol + berg), hämtat ur spelets egna bildscener. Ingen bokstav."""
from PIL import Image, ImageDraw, ImageFont

TERRA = (181, 83, 42, 255)
CREAM = (253, 248, 236, 255)
GOLD = (232, 181, 58, 255)
DARK = (43, 43, 51, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=TERRA)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=TERRA)
    k = S * safe
    m = (S - k) / 2
    # ramen
    x0, y0, x1, y1 = m + k * 0.14, m + k * 0.20, m + k * 0.86, m + k * 0.80
    d.rounded_rectangle([x0, y0, x1, y1], radius=int(k * 0.06), fill=CREAM)
    # solen
    r = k * 0.10
    d.ellipse([x0 + k * 0.12 - r, y0 + k * 0.13 - r, x0 + k * 0.12 + r, y0 + k * 0.13 + r], fill=GOLD)
    # berget
    d.polygon([(x0 + k * 0.05, y1 - k * 0.06), (x0 + k * 0.26, y1 - k * 0.34),
               (x0 + k * 0.47, y1 - k * 0.06)], fill=TERRA)
    d.polygon([(x0 + k * 0.33, y1 - k * 0.06), (x0 + k * 0.48, y1 - k * 0.22),
               (x0 + k * 0.63, y1 - k * 0.06)], fill=DARK)
    return im.resize((size, size), Image.LANCZOS)


def og():
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (247, 242, 230))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 12], fill=TERRA)
    big = icon(320).convert("RGB")
    im.paste(big, (110, 155))
    f1 = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    f2 = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    try:
        t1 = ImageFont.truetype(f1, 92)
        t2 = ImageFont.truetype(f2, 40)
        t3 = ImageFont.truetype(f2, 30)
    except Exception:
        t1 = t2 = t3 = None
    d.text((510, 200), "Blickfånget", fill=(43, 43, 51), font=t1)
    d.text((514, 330), "Läs bilden som en bildanalytiker", fill=(181, 83, 42), font=t2)
    d.text((514, 400), "Bild åk 4–6", fill=(80, 80, 86), font=t3)
    im.save("public/og.png")


if __name__ == "__main__":
    p = "public/"
    icon(512).save(p + "icon-512.png")
    icon(192).save(p + "icon-192.png")
    icon(48).save(p + "favicon-48.png")
    icon(180, full_bleed=True).save(p + "apple-touch-icon.png")
    icon(512, full_bleed=True, safe=0.8).save(p + "icon-maskable-512.png")
    icon(192, full_bleed=True, safe=0.8).save(p + "icon-maskable-192.png")
    og()
    print("ikoner och og skrivna")
