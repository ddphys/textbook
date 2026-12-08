"""Рисунки 2025/26. Оригиналы — originaly/2526-*.png.
Схемы 2526-v1-2 и 2526-v2-2-ispravlen нарисованы раньше отдельным скриптом и лежат в site/public/risunki готовыми."""
from risovat import Fig, fig, INK, SEC


@fig('2526-v1-4')
def v1_4():
    f = Fig(460, 360, 'Рисунок к задачам 2526-v1-4 и 2526-v2-4: цикл 1–2–3–4 на диаграмме p–V. Точки 1 и 4 при объёме V1, 1 выше 4; точки 2 и 3 при объёме V2, 2 выше 3. Прямые 1–2 и 4–3 продолжены пунктиром в начало координат, участки 2–3 и 4–1 вертикальные.')
    ox, oy = 50, 300
    f.arrow(ox, oy, 430, oy, width=1.6, head=13)
    f.arrow(ox, oy, ox, 22, width=1.6, head=13)
    f.text(64, 42, 'p', size=26)
    f.text(410, 274, 'V', size=26)
    v1, v2 = 190, 330
    k1, k2 = 0.95, 0.38
    p = lambda v, k: oy - k * (v - ox)
    P1, P2, P4, P3 = (v1, p(v1, k1)), (v2, p(v2, k1)), (v1, p(v1, k2)), (v2, p(v2, k2))
    f.line(ox, oy, *P1, color=SEC, width=1.3, dash='5 4')
    f.line(ox, oy, *P4, color=SEC, width=1.3, dash='5 4')
    f.line(v1, P4[1], v1, oy, color=SEC, width=1.3, dash='5 4')
    f.line(v2, P3[1], v2, oy, color=SEC, width=1.3, dash='5 4')
    f.path(f'M {P1[0]:g} {P1[1]:g} L {P2[0]:g} {P2[1]:g} L {P3[0]:g} {P3[1]:g} L {P4[0]:g} {P4[1]:g} Z', width=3.4)
    f.text(P1[0] - 26, P1[1] - 8, '1', size=24, italic=False)
    f.text(P2[0] + 10, P2[1] + 6, '2', size=24, italic=False)
    f.text(P3[0] + 10, P3[1] + 24, '3', size=24, italic=False)
    f.text(P4[0] + 10, P4[1] + 26, '4', size=24, italic=False)
    f.text(v1, oy + 34, 'V', size=24, anchor='middle', sub='1')
    f.text(v2, oy + 34, 'V', size=24, anchor='middle', sub='2')
    return f


@fig('2526-v1-5')
def v1_5():
    f = Fig(760, 430, 'Рисунок к задачам 2526-v1-5 и 2526-v2-5. Рис. 1: разрез цилиндра с вращающейся жидкостью, поверхность жидкости в сечении — парабола с вершиной на оси. На верхнем крае цилиндра лежит собирающая линза Л, над ней на оси точечный источник S. Датчик на стержне опущен по оси на высоту h над вершиной параболы. Рис. 2: график сигнала датчика I_Ф от h — ровная линия с узким пиком при h = F.')
    # Рис. 1
    xl, xr, yt, yb = 60, 260, 70, 340
    ax = (xl + xr) / 2
    f.raw(f'<rect x="{xl}" y="{yt}" width="{xr - xl}" height="{yb - yt}" fill="none" stroke="{INK}" stroke-width="3"/>')
    yv = 220
    a = (yv - 120) / ((xr - ax) ** 2)
    pts = ' '.join(f'L {x:g} {yv - a * (x - ax) ** 2:.1f}' for x in range(xl, xr + 1, 4))
    f.raw(f'<path d="M {xl} {yb} {pts} L {xr} {yb} Z" fill="#e9eef3" stroke="none"/>')
    f.raw(f'<path d="M{pts[1:]}" fill="none" stroke="{ACC_LIQ}" stroke-width="3"/>')
    for row, y in enumerate(range(150, 335, 26)):
        for x in range(xl + 14 + (row % 2) * 16, xr - 10, 34):
            if y > yv - a * (x - ax) ** 2 + 8 and y > yv - a * (x + 14 - ax) ** 2 + 8:
                f.line(x, y, x + 14, y, color=SEC, width=1.4)
    f.line(ax, 30, ax, 380, color=SEC, width=1.2, dash='10 4 2 4')
    f.arrow(ax, yt - 22, xl - 22, yt - 22, width=4, head=20)
    f.arrow(ax, yt - 22, xr + 22, yt - 22, width=4, head=20)
    f.text(xr + 30, yt - 12, 'Л', size=26, italic=False)
    f.node(ax, 24, r=6)
    f.text(ax + 10, 30, 'S', size=26)
    yd = 158
    f.line(ax, yt - 22, ax, yd, width=3)
    f.node(ax, yd, r=7)
    f.line(ax, yd, xr + 50, yd, width=1.5)
    f.line(ax, yv, xr + 50, yv, width=1.5)
    f.arrow(xr + 26, yd, xr + 26, yv, width=1.5, head=11, both=True)
    f.text(xr + 32, 198, 'h', size=24)
    f.text(ax, 412, 'Рис. 1', size=22, italic=False, anchor='middle')
    # Рис. 2
    gx, gy = 410, 330
    f.arrow(gx, gy, 735, gy, width=1.6, head=13)
    f.arrow(gx, gy, gx, 150, width=1.6, head=13)
    f.text(gx + 12, 178, 'I', size=24, sub='Ф')
    f.text(724, 362, 'h', size=24)
    xf = 600
    f.path(f'M {gx + 6} 312 H {xf - 10} L {xf - 3} 210 L {xf + 3} 210 L {xf + 10} 312 H 700', width=3)
    f.line(xf, 212, xf, gy, color=SEC, width=1.2, dash='4 4')
    f.text(xf, 362, 'F', size=24, anchor='middle')
    f.text(560, 412, 'Рис. 2', size=22, italic=False, anchor='middle')
    return f


ACC_LIQ = '#7d6a3a'
