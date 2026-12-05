#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Kalla kriget: marinblå ruta med en vit tidslinje
och en röd stjärna vid slutet. Motiv ur spelet, ingen bokstav."""
from PIL import Image, ImageDraw

BLUE = (58, 85, 112, 255)
WHITE = (251, 247, 239, 255)
RED = (179, 53, 44, 255)
GOLD = (232, 185, 74, 255)


def stjarna(d, cx, cy, r, fyll):
    p = []
    for i in range(10):
        import math
        a = -math.pi / 2 + i * math.pi / 5
        rr = r * (0.45 if i % 2 else 1.0)
        p.append((cx + math.cos(a) * rr, cy + math.sin(a) * rr))
    d.polygon(p, fill=fyll)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=BLUE)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=BLUE)
    k = S * safe
    m = (S - k) / 2
    # tidslinjen
    y = m + k * 0.62
    x0, x1 = m + k * 0.18, m + k * 0.82
    d.rounded_rectangle([x0, y - k * 0.035, x1, y + k * 0.035], radius=k * 0.035, fill=WHITE)
    # tre streck
    for f in (0.18, 0.5, 0.82):
        x = x0 + (x1 - x0) * f
        d.rounded_rectangle([x - k * 0.022, y - k * 0.12, x + k * 0.022, y + k * 0.12],
                            radius=k * 0.022, fill=WHITE)
    # stjärnan ovanför slutet
    stjarna(d, x0 + (x1 - x0) * 0.82, m + k * 0.33, k * 0.17, RED)
    # en liten mur under linjen
    d.rounded_rectangle([x0 + (x1 - x0) * 0.36, y + k * 0.14, x0 + (x1 - x0) * 0.64, y + k * 0.30],
                        radius=k * 0.03, fill=GOLD)
    return im.resize((size, size), Image.LANCZOS)


if __name__ == "__main__":
    p = "public/"
    icon(512).save(p + "icon-512.png")
    icon(192).save(p + "icon-192.png")
    icon(48).save(p + "favicon-48.png")
    icon(180, full_bleed=True).save(p + "apple-touch-icon.png")
    icon(512, full_bleed=True, safe=0.8).save(p + "icon-maskable-512.png")
    icon(192, full_bleed=True, safe=0.8).save(p + "icon-maskable-192.png")
    print("ikoner skrivna")
