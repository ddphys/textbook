"""Рисунки задач «Шаг в будущее» в SVG.

Запуск: python3 risovat.py — пишет файлы в site/public/risunki/.
Каждая функция fig_<id>() возвращает один рисунок. Оригиналы для сверки — в originaly/.
"""
from pathlib import Path
import math

OUT = Path(__file__).resolve().parents[3] / 'site' / 'public' / 'risunki'
INK = '#1b1d25'
SEC = '#4c5062'
VEL = '#006a9e'
ACC = '#a35108'
FORCE = '#ab3557'
FIELD = '#7145a5'
RED = '#c8102e'
GREEN = '#1a8a3a'
FONT = 'STIX Two Text, Times New Roman, serif'


class Fig:
    def __init__(self, w, h, title):
        self.w, self.h, self.title = w, h, title
        self.wires, self.top, self.markers = [], [], set()

    # --- провода и простые линии (рисуются первыми, элементы их перекрывают)
    def wire(self, *pts, color=INK, width=2):
        d = 'M ' + ' L '.join(f'{x:g} {y:g}' for x, y in pts)
        self.wires.append(f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linejoin="miter" stroke-linecap="square"/>')

    def line(self, x1, y1, x2, y2, color=INK, width=1.5, dash=None, layer='top', cap='round'):
        da = f' stroke-dasharray="{dash}"' if dash else ''
        s = f'<line x1="{x1:g}" y1="{y1:g}" x2="{x2:g}" y2="{y2:g}" stroke="{color}" stroke-width="{width}" stroke-linecap="{cap}"{da}/>'
        (self.wires if layer == 'wires' else self.top).append(s)

    def path(self, d, color=INK, width=2, fill='none', dash=None, layer='top', extra=''):
        da = f' stroke-dasharray="{dash}"' if dash else ''
        s = f'<path d="{d}" fill="{fill}" stroke="{color}" stroke-width="{width}" stroke-linejoin="round"{da}{extra}/>'
        (self.wires if layer == 'wires' else self.top).append(s)

    def raw(self, s):
        self.top.append(s)

    # --- элементы цепей
    def resistor(self, x, y, vertical=False, L=50, W=20, nonlinear=False, number=None):
        w, h = (W, L) if vertical else (L, W)
        self.top.append(f'<rect x="{x - w/2:g}" y="{y - h/2:g}" width="{w:g}" height="{h:g}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
        if nonlinear:
            # косая черта с полочкой — нелинейный элемент
            if vertical:
                self.top.append(f'<path d="M {x - 24:g} {y + 14:g} H {x - 12:g} L {x + 14:g} {y - 20:g}" fill="none" stroke="{INK}" stroke-width="1.8"/>')
            else:
                self.top.append(f'<path d="M {x - 20:g} {y + 16:g} H {x - 10:g} L {x + 18:g} {y - 14:g}" fill="none" stroke="{INK}" stroke-width="1.8"/>')
        if number is not None:
            self.text(x, y + 5, str(number), size=14, color=RED, italic=True, anchor='middle')

    def battery(self, x, y, vertical=True, plus_first=True, gap=10, long=36, short=18, label_plus=False):
        """Источник ЭДС: длинная тонкая пластина — плюс, короткая толстая — минус.
        vertical=True — источник в вертикальном проводе, пластины горизонтальны;
        plus_first — длинная пластина сверху (или слева)."""
        a, b = (y - gap / 2, y + gap / 2)
        lp, sp = (a, b) if plus_first else (b, a)
        if vertical:
            self.top.append(f'<rect x="{x - long/2 - 2:g}" y="{a:g}" width="{long + 4:g}" height="{gap:g}" fill="#fff"/>')
            self.top.append(f'<line x1="{x - long/2:g}" y1="{lp:g}" x2="{x + long/2:g}" y2="{lp:g}" stroke="{INK}" stroke-width="2"/>')
            self.top.append(f'<line x1="{x - short/2:g}" y1="{sp:g}" x2="{x + short/2:g}" y2="{sp:g}" stroke="{INK}" stroke-width="5"/>')
        else:
            a, b = (x - gap / 2, x + gap / 2)
            lp, sp = (a, b) if plus_first else (b, a)
            self.top.append(f'<rect x="{a:g}" y="{y - long/2 - 2:g}" width="{gap:g}" height="{long + 4:g}" fill="#fff"/>')
            self.top.append(f'<line x1="{lp:g}" y1="{y - long/2:g}" x2="{lp:g}" y2="{y + long/2:g}" stroke="{INK}" stroke-width="2"/>')
            self.top.append(f'<line x1="{sp:g}" y1="{y - short/2:g}" x2="{sp:g}" y2="{y + short/2:g}" stroke="{INK}" stroke-width="5"/>')

    def source_circle(self, x, y, r=18, up=True):
        """Источник ЭДС кружком со стрелкой внутри (стрелка — к плюсу)."""
        self.top.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
        y1, y2 = (y + r, y - r + 3) if up else (y - r, y + r - 3)
        self.arrow(x, y1, x, y2, color=INK, width=2, head=9)

    def meter(self, x, y, letter, r=19):
        self.top.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
        self.text(x, y + 8, letter, size=25, italic=False, anchor='middle')

    def node(self, x, y, r=3.4, color=INK):
        self.top.append(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{color}"/>')

    def terminal(self, x, y):
        self.top.append(f'<circle cx="{x:g}" cy="{y:g}" r="4" fill="#fff" stroke="{INK}" stroke-width="1.6"/>')

    # --- стрелки и подписи
    def arrow(self, x1, y1, x2, y2, color=INK, width=2, head=10, both=False, dash=None):
        ang = math.atan2(y2 - y1, x2 - x1)
        def tip(xt, yt, a):
            p1 = (xt - head * math.cos(a) + head * 0.38 * math.sin(a), yt - head * math.sin(a) - head * 0.38 * math.cos(a))
            p2 = (xt - head * math.cos(a) - head * 0.38 * math.sin(a), yt - head * math.sin(a) + head * 0.38 * math.cos(a))
            return f'<path d="M {xt:g} {yt:g} L {p1[0]:.1f} {p1[1]:.1f} L {p2[0]:.1f} {p2[1]:.1f} Z" fill="{color}"/>'
        sx, sy = x1, y1
        ex, ey = x2 - head * 0.8 * math.cos(ang), y2 - head * 0.8 * math.sin(ang)
        if both:
            sx, sy = x1 + head * 0.8 * math.cos(ang), y1 + head * 0.8 * math.sin(ang)
        da = f' stroke-dasharray="{dash}"' if dash else ''
        self.top.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="{color}" stroke-width="{width}"{da}/>')
        self.top.append(tip(x2, y2, ang))
        if both:
            self.top.append(tip(x1, y1, ang + math.pi))

    def text(self, x, y, s, size=20, color=INK, italic=True, anchor='start', bold=False, sub=None, sup=None):
        st = ' font-style="italic"' if italic else ''
        bw = ' font-weight="700"' if bold else ''
        inner = s
        if sub is not None:
            inner += f'<tspan font-size="{size * 0.65:g}" dy="{size * 0.25:g}">{sub}</tspan>'
        if sup is not None:
            inner += f'<tspan font-size="{size * 0.65:g}" dy="{-size * 0.4:g}">{sup}</tspan>'
        self.top.append(f'<text x="{x:g}" y="{y:g}" font-family="{FONT}" font-size="{size:g}" fill="{color}" text-anchor="{anchor}"{st}{bw}>{inner}</text>')

    def vec(self, x, y, s, size=20, color=INK, sub=None):
        """Буква со стрелкой вектора сверху."""
        self.text(x, y, s, size=size, color=color, sub=sub)
        w = size * 0.55
        self.top.append(f'<path d="M {x:g} {y - size * 0.82:g} H {x + w:g} M {x + w - 4:g} {y - size * 0.82 - 3:g} L {x + w:g} {y - size * 0.82:g} L {x + w - 4:g} {y - size * 0.82 + 3:g}" fill="none" stroke="{color}" stroke-width="1.2"/>')

    def hatch(self, x1, y1, x2, y2, side='below', step=12, depth=10, color=INK):
        """Штриховка опоры вдоль отрезка (горизонтального или вертикального)."""
        out = []
        if y1 == y2:
            x = min(x1, x2)
            while x < max(x1, x2):
                dy = depth if side == 'below' else -depth
                out.append(f'M {x + depth:g} {y1:g} L {x:g} {y1 + dy:g}')
                x += step
        else:
            y = min(y1, y2)
            while y < max(y1, y2):
                dx = depth if side == 'right' else -depth
                out.append(f'M {x1:g} {y:g} L {x1 + dx:g} {y + depth:g}')
                y += step
        self.top.append(f'<path d="{" ".join(out)}" fill="none" stroke="{color}" stroke-width="1.2"/>')

    def smooth(self, pts, color=INK, width=2.6, layer='top'):
        """Гладкая кривая через точки (Катмулл — Ром)."""
        d = f'M {pts[0][0]:.1f} {pts[0][1]:.1f}'
        for i in range(len(pts) - 1):
            p0 = pts[max(i - 1, 0)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(i + 2, len(pts) - 1)]
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            d += f' C {c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
        self.path(d, color=color, width=width, layer=layer)

    def graph(self, x0, y0, cell, nx, ny, xt, yt, xl, yl, data=None, sx=1.0, sy=1.0):
        """Сетка графика: x0, y0 — начало координат на рисунке; xt, yt — подписи делений
        (по одной на линию сетки, пустая строка — без подписи); data — точки кривой в единицах
        графика; sx, sy — сколько единиц в одной клетке."""
        g = []
        for i in range(nx + 1):
            g.append(f'M {x0 + i * cell:g} {y0:g} V {y0 - ny * cell:g}')
        for j in range(ny + 1):
            g.append(f'M {x0:g} {y0 - j * cell:g} H {x0 + nx * cell:g}')
        self.top.append(f'<path d="{" ".join(g)}" fill="none" stroke="{INK}" stroke-width="1.6"/>')
        for i, t in enumerate(xt):
            if t:
                self.text(x0 + i * cell, y0 + 32, t, size=26, anchor='middle', bold=True)
        for j, t in enumerate(yt):
            if t:
                self.text(x0 - 10, y0 - j * cell + 9, t, size=26, anchor='end', bold=True)
        self.text(x0 + nx * cell + 6, y0 + 32, xl, size=26, bold=True)
        self.text(x0 - 10, y0 - ny * cell + 9, yl, size=26, anchor='end', bold=True)
        if data:
            self.smooth([(x0 + u / sx * cell, y0 - v / sy * cell) for u, v in data], width=3.2)
        return lambda u, v: (x0 + u / sx * cell, y0 - v / sy * cell)

    def switch(self, x1, y1, x2, y2, t1=0.38, t2=0.62, angle=28):
        """Провод от (x1, y1) до (x2, y2) с разомкнутым ключом посередине."""
        ax, ay = x1 + (x2 - x1) * t1, y1 + (y2 - y1) * t1
        bx, by = x1 + (x2 - x1) * t2, y1 + (y2 - y1) * t2
        self.wire((x1, y1), (ax, ay))
        self.wire((bx, by), (x2, y2))
        L = math.hypot(bx - ax, by - ay) * 1.12
        a = math.atan2(by - ay, bx - ax) - math.radians(angle)
        self.line(ax, ay, ax + L * math.cos(a), ay + L * math.sin(a), width=2)
        return (ax + L * math.cos(a), ay + L * math.sin(a))

    def svg(self):
        body = '\n'.join(self.wires + self.top)
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w:g} {self.h:g}" role="img" aria-label="{self.title}">\n'
                f'<title>{self.title}</title>\n<rect width="100%" height="100%" fill="#fff"/>\n{body}\n</svg>\n')


FIGS = {}


def fig(name):
    def deco(f):
        FIGS[name] = f
        return f
    return deco


if __name__ == '__main__':
    import importlib, sys
    sys.path.insert(0, str(Path(__file__).parent))
    for mod in ('risunki_2324', 'risunki_2425', 'risunki_2526'):
        try:
            importlib.import_module(mod)
        except ModuleNotFoundError as e:
            if e.name != mod:
                raise
    import risovat as base
    OUT.mkdir(parents=True, exist_ok=True)
    for name, f in base.FIGS.items():
        (OUT / f'{name}.svg').write_text(f().svg(), encoding='utf-8')
        print(name)
