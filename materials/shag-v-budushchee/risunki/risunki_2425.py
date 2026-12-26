"""2024/25 diagrams. Originals in originaly/2425-*.png."""
from risovat import Fig, fig, INK, SEC


def _hatched_rect(f, x1, y1, x2, y2, step=12):
    f.raw(f'<rect x="{x1}" y="{y1}" width="{x2 - x1}" height="{y2 - y1}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    parts = []
    x = x1 - (y2 - y1)
    while x < x2:
        ax, ay, bx, by = x, y2, x + (y2 - y1), y1
        if ax < x1:
            ay = y2 - (x1 - ax); ax = x1
        if bx > x2:
            by = y1 + (bx - x2); bx = x2
        if ax < bx:
            parts.append(f'M {ax:g} {ay:g} L {bx:g} {by:g}')
        x += step
    f.raw(f'<path d="{" ".join(parts)}" fill="none" stroke="{INK}" stroke-width="1.1"/>')


def _pulley(f, cx, cy, r):
    f.raw(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    f.raw(f'<circle cx="{cx}" cy="{cy}" r="7" fill="#fff" stroke="{INK}" stroke-width="1.6"/>')
    f.node(cx, cy, r=2.4)


@fig('2425-v1-1')
def v1_1():
    f = Fig(300, 420, 'Рисунок к задаче 2425-v1-1: неподвижный блок подвешен к потолку; нить слева привязана к широкой пластине m1, справа проходит сквозь отверстие у правого края пластины и держит груз m2 ниже пластины.')
    f.line(95, 30, 255, 30, width=2)
    f.hatch(95, 30, 255, 30, side='above', step=12, depth=9)
    f.line(175, 30, 175, 95, width=1.6)
    _pulley(f, 175, 95, 38)
    f.line(137, 95, 137, 250, width=1.6)
    f.line(213, 95, 213, 340, width=1.6, layer='wires')
    _hatched_rect(f, 40, 250, 245, 284)
    f.raw(f'<rect x="207" y="250" width="12" height="34" fill="#fff" stroke="{INK}" stroke-width="1.4"/>')
    f.line(213, 250, 213, 284, width=1.6)
    f.raw(f'<rect x="187" y="340" width="54" height="54" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    f.text(52, 316, 'm', size=24, sub='1')
    f.text(252, 380, 'm', size=24, sub='2')
    return f


@fig('2425-v2-1')
def v2_1():
    f = Fig(300, 440, 'Рисунок к задаче 2425-v2-1: вертикальная штанга на основании, на её верхнем конце блок; нить слева держит груз m1, справа привязана к пластине m2, сквозь отверстие в которой проходит штанга; m2 выше m1.')
    f.line(20, 420, 280, 420, width=2)
    f.hatch(20, 420, 280, 420, side='below', step=16, depth=10)
    f.raw(f'<rect x="112" y="60" width="12" height="360" fill="#fff" stroke="{INK}" stroke-width="1.6"/>')
    _pulley(f, 118, 60, 46)
    f.line(72, 60, 72, 270, width=1.6)
    f.line(164, 60, 164, 172, width=1.6)
    _hatched_rect(f, 80, 172, 108, 226)
    _hatched_rect(f, 128, 172, 240, 226)
    f.raw(f'<rect x="44" y="270" width="56" height="56" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    f.text(150, 256, 'm', size=24, sub='2')
    f.text(52, 360, 'm', size=24, sub='1')
    return f


def _bar(f, x, y, s, size=24, sub=None):
    f.text(x, y, s, size=size, sub=sub)
    f.line(x, y - size * 0.85, x + size * 0.55, y - size * 0.85, width=1.3)


@fig('2425-v1-4')
def v1_4():
    f = Fig(520, 390, 'Рисунок к задачам 2425-v1-4 и 2425-v2-4: заряд +q левее начала координат O движется вправо со скоростью v0; от O вправо полоса шириной l/2 с полем E, направленным влево; за ней полоса шириной h с магнитным полем B, направленным к наблюдателю.')
    a, b, c = 180, 330, 475
    f.line(a, 70, a, 370, color=SEC, width=1.2, dash='14 4 2 4')
    f.line(b, 70, b, 370, color=SEC, width=1.2, dash='8 5')
    f.line(c, 70, c, 370, color=SEC, width=1.2, dash='8 5')
    for y in (128, 178, 230, 278):
        f.arrow(b - 2, y, a + 2, y, width=1.6, head=13)
    f.arrow(a, 194, b - 4, 194, width=1.4, head=12)
    f.text(b - 22, 220, 'x', size=20)
    f.line(108, 194, a, 194, width=1.6)
    f.arrow(108, 194, 168, 194, width=2, head=13)
    f.node(108, 194, r=5); f.node(a, 194, r=5)
    f.text(56, 232, '+q', size=26)
    _bar(f, 92, 160, 'v', size=30, sub='0')
    f.text(160, 230, 'O', size=20)
    _bar(f, 236, 104, 'E', size=24)
    _bar(f, 406, 104, 'B', size=24)
    for x, y in [(362, 132), (432, 192), (362, 232), (425, 278), (350, 308)]:
        f.raw(f'<circle cx="{x}" cy="{y}" r="11" fill="#fff" stroke="{INK}" stroke-width="2"/>')
        f.node(x, y, r=3.4)
    f.arrow(a, 376, b, 376, width=1.2, head=11, both=True)
    f.arrow(b, 376, c, 376, width=1.2, head=11, both=True)
    f.text((a + b) / 2, 368, 'l/2', size=24, anchor='middle')
    f.text((b + c) / 2, 368, 'h', size=24, anchor='middle')
    return f


@fig('2425-v1-5-reshenie')
def v1_5_r():
    f = Fig(420, 400, 'Рисунок из решения 2425-v1-5 и 2425-v2-5: сосуд дном вверх погружён в воду; от поверхности воды до дна сосуда h, от поверхности до границы воды и воздуха внутри h + L − x, слой воды в сосуде высотой x.')
    top, y0, yb, yx = 18, 95, 390, 350
    f.line(40, top, 390, top, width=3)
    x1, x2 = 90, 240
    wall = f'M {x1} {yb} V {y0} H {x2} V {yb}'
    f.raw(f'<path d="{wall}" fill="none" stroke="{INK}" stroke-width="14" stroke-linejoin="miter"/>')
    f.raw(f'<path d="{wall}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="miter"/>')
    f.raw(f'<path d="{wall}" fill="none" stroke="{SEC}" stroke-width="5" stroke-dasharray="1.5 3" stroke-linejoin="miter"/>')
    f.raw(f'<path d="M {x1 - 7} {yb} H {x1 + 7} M {x2 - 7} {yb} H {x2 + 7}" stroke="{INK}" stroke-width="2.5"/>')
    f.line(x1, yx, 330, yx, width=1.8)
    f.line(x2, yb, 330, yb, width=1.8)
    f.arrow(112, top, 112, y0 - 6, width=1.8, head=12, both=True)
    f.text(124, 64, 'h', size=24)
    f.arrow(310, top, 310, yx, width=1.8, head=12, both=True)
    f.text(322, 190, 'h + L − x', size=24)
    f.arrow(310, yx, 310, yb, width=1.8, head=10, both=True)
    f.text(322, 378, 'x', size=24)
    return f
