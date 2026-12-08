"""Рисунки 2023/24. Оригиналы — originaly/2324-*.png."""
import math
from risovat import Fig, fig, INK, SEC, RED, GREEN


def _v1_1(f, pomety=False):
    L, Rx, T, B, Ab = 60, 430, 40, 270, 370
    f.wire((L, T), (Rx, T), (Rx, Ab), (110, Ab), (110, B))
    f.wire((L, T), (L, B), (Rx, B))
    f.wire((150, T), (150, 168))
    f.wire((248, 178), (248, B))
    f.line(150, 168, 236, 140, width=2)                 # ключ разомкнут
    f.battery(L, 150, vertical=True, plus_first=True)
    f.resistor(255, T)
    f.resistor(180, B)
    f.resistor(330, B)
    f.meter(250, Ab, 'A')
    for x, y in [(150, T), (110, B), (248, B), (Rx, B)]:
        f.node(x, y)
    f.text(18, 140, 'ℰ', size=30)
    f.text(250, 84, 'R', size=28)
    f.text(160, 134, 'K', size=28)
    f.text(168, 246, 'R', size=28)
    f.text(318, 246, 'R', size=28)
    if pomety:
        f.text(255, T + 5, '1', size=14, color=RED, anchor='middle')
        f.text(330, B + 5, '2', size=14, color=RED, anchor='middle')
        f.text(180, B + 5, '3', size=14, color=RED, anchor='middle')
        for x, y, s, dx, dy in [(150, T, 'a', -8, -10), (248, B, 'a', -6, 30), (110, B, 'b', -26, 30), (Rx, B, 'b', 10, 30)]:
            f.node(x, y, r=4.5, color=RED)
            f.text(x + dx, y + dy, s, size=24, color=RED)


@fig('2324-v1-1')
def v1_1():
    f = Fig(470, 400, 'Схема к задаче 2324-v1-1: источник ℰ слева; сверху резистор R; снизу два резистора R последовательно; ключ K между верхним проводом и точкой между нижними резисторами; амперметр A параллельно паре нижних резисторов.')
    _v1_1(f)
    return f


@fig('2324-v1-1-reshenie')
def v1_1_r():
    f = Fig(470, 400, 'Схема из решения 2324-v1-1: та же цепь; точки a — на верхнем проводе и между нижними резисторами, точки b — по краям нижних резисторов; резисторы пронумерованы 1, 2, 3.')
    _v1_1(f, pomety=True)
    return f


@fig('2324-v2-1')
def v2_1():
    L, Rx, T, B = 70, 340, 45, 330
    f = Fig(400, 380, 'Схема к задаче 2324-v2-1: в левом верхнем углу амперметр A, слева резистор R и источник ℰ1, сверху резистор R с вольтметром V параллельно, справа резистор R, снизу источник ℰ2; диагональная ветвь с разомкнутым ключом K из нижнего левого угла в правую сторону над резистором.')
    f.wire((L, B), (L, T), (Rx, T), (Rx, B), (L, B))
    f.wire((145, T), (145, 130), (Rx, 130))
    bx, by = f.switch(L, B, Rx, 130, t1=0.43, t2=0.57, angle=30)
    f.meter(102, T, 'A')
    f.resistor(240, T)
    f.meter(205, 130, 'V')
    f.resistor(L, 120, vertical=True)
    f.battery(L, 215, vertical=True, plus_first=False)
    f.resistor(Rx, 235, vertical=True)
    f.battery(215, B, vertical=False, plus_first=True)
    for x, y in [(145, T), (Rx, 130), (L, B)]:
        f.node(x, y)
    f.text(20, 130, 'R', size=28)
    f.text(16, 214, 'ℰ', size=30, sub='1')
    f.text(228, 86, 'R', size=28)
    f.text(150, 230, 'K', size=28)
    f.text(292, 246, 'R', size=28)
    f.text(222, 372, 'ℰ', size=30, sub='2')
    return f


def _v1_2_circuit(f, reshenie=False):
    """Цепь 2324-v1-2. reshenie=True — схема из решения: без R1 и A, вольтметр на R3."""
    T, B, L, M = 97, 380, 100, 310
    f.wire((L, T), (L, B), (M, B))
    f.wire((L, T), (M, T))
    f.wire((L, 200), (M, 200))
    f.wire((M, T), (M, B))
    if reshenie:
        f.wire((M, T), (410, T), (410, B), (M, B))
        f.meter(410, 250, 'V')
    else:
        f.wire((M, T), (520, T), (520, B), (M, B))
        f.wire((400, T), (400, 295), (520, 295))
        f.meter(400, 190, 'V')
        f.resistor(520, 200, vertical=True, L=110, W=26, nonlinear=True)
        f.meter(430, B, 'A')
        f.node(400, T); f.node(520, 295)
    f.source_circle(L, 290, r=24)
    f.resistor(210, T, L=90, W=26)
    f.resistor(210, 200, L=90, W=26)
    f.resistor(M, 290, vertical=True, L=90, W=26)
    for x, y in [(L, 200), (M, T), (M, 200), (M, B)]:
        f.node(x, y)
    f.text(L - 48, 250, 'E', size=28, bold=True)
    f.text(L + 10, 250, '+', size=22, italic=False)
    f.text(L + 10, 345, '–', size=22, italic=False)
    f.text(200, 80, 'R', size=28, bold=True)
    f.text(200, 180, 'R', size=28, bold=True)
    f.text(M - 52, 285, 'R', size=28, bold=True)
    if reshenie:
        f.text(210, T + 6, '1', size=16, color=RED, anchor='middle')
        f.text(210, 206, '2', size=16, color=RED, anchor='middle')
        f.text(M, 296, '3', size=16, color=RED, anchor='middle')
        f.arrow(150, 45, 230, 45, width=2)
        f.text(165, 35, 'I', size=26, bold=True, sub='1')
        f.arrow(150, 230, 230, 230, width=2)
        f.text(140, 262, 'I', size=26, bold=True, sub='2')
        f.arrow(345, 260, 345, 330, width=2)
        f.text(352, 252, 'I', size=26, bold=True, sub='3')
    else:
        f.text(555, 205, 'R1', size=28, bold=True)


def _vah_v1(f, x0, load=False):
    data = [(0, 0), (0.2, 3.8), (0.45, 6.6), (0.75, 8.6), (1, 10), (1.2, 11.8), (1.35, 14.2), (1.45, 17), (1.5, 20)]
    P = f.graph(x0, 380, 65, 4, 4, ['0', '0,5', '1', '1,5', ''], ['0', '5', '10', '15', ''], 'I,A', 'U,B', data, sx=0.5, sy=5)
    if load:
        f.line(*P(0, 20), *P(2, 0), color=RED, width=2.2)
        f.line(*P(0, 10), *P(1, 10), color=RED, width=2, dash='9 6')
        f.line(*P(1, 10), *P(1, 0), color=RED, width=2, dash='9 6')
        f.node(*P(1, 10), r=5, color=GREEN)
        x, y = P(1, 10)
        f.text(x - 6, y - 14, 'O', size=22, color=GREEN)


@fig('2324-v1-2')
def v1_2():
    f = Fig(1100, 440, 'Схема и график к задаче 2324-v1-2: источник E кружком со стрелкой; два резистора R параллельно от плюса к общему узлу, от него третий R к минусу; справа нелинейный элемент R1 с вольтметром V параллельно и амперметром A в нижнем проводе. График ВАХ: I от 0 до 2 А, U от 0 до 20 В, кривая через (1; 10) и (1,5; 20).')
    _v1_2_circuit(f)
    _vah_v1(f, 780)
    return f


@fig('2324-v1-2-reshenie')
def v1_2_r():
    f = Fig(470, 430, 'Схема холостого хода из решения 2324-v1-2: нелинейный элемент и амперметр убраны, вольтметр подключён к резистору 3; токи I1, I2 вправо, I3 вниз.')
    _v1_2_circuit(f, reshenie=True)
    return f


@fig('2324-v1-2-reshenie-2')
def v1_2_r2():
    f = Fig(880, 440, 'Схема и график из решения 2324-v1-2: источник заменён проводом, резисторы 1, 2, 3 включены между двумя выводами справа; на ВАХ красная нагрузочная прямая от (0; 20) до (2; 0), зелёная точка O при (1; 10).')
    T, B, L, M = 97, 380, 60, 270
    f.wire((L, T), (L, B), (M, B))
    f.wire((L, T), (M, T), (M, B))
    f.wire((L, 200), (M, 200))
    f.wire((M, T), (380, T))
    f.wire((M, B), (380, B))
    f.terminal(380, T); f.terminal(380, B)
    f.resistor(165, T, L=90, W=26); f.resistor(165, 200, L=90, W=26); f.resistor(M, 290, vertical=True, L=90, W=26)
    for x, y in [(L, 200), (M, T), (M, 200), (M, B)]:
        f.node(x, y)
    f.text(155, 80, 'R', size=28, bold=True); f.text(155, 180, 'R', size=28, bold=True); f.text(M - 52, 285, 'R', size=28, bold=True)
    f.text(165, T + 6, '1', size=16, color=RED, anchor='middle'); f.text(165, 206, '2', size=16, color=RED, anchor='middle'); f.text(M, 296, '3', size=16, color=RED, anchor='middle')
    _vah_v1(f, 560, load=True)
    return f


def _vah_v2(f, x0, load=False):
    data = [(0, 0), (0.5, 8), (0.9, 30), (1.15, 80), (1.4, 118), (1.9, 140), (2.5, 150), (4, 163), (5.5, 172), (7.5, 183), (10, 193)]
    P = f.graph(x0, 380, 75, 4, 4, ['0', '2,5', '5', '7,5', ''], ['0', '50', '100', '150', ''], 'I,A', 'U,B', data, sx=2.5, sy=50)
    if load:
        f.line(*P(0, 200), *P(10, 0), color=RED, width=2.2)
        f.line(*P(0, 150), *P(2.5, 150), color=RED, width=2, dash='9 6')
        f.line(*P(2.5, 150), *P(2.5, 0), color=RED, width=2, dash='9 6')
        f.node(*P(2.5, 150), r=5, color=GREEN)
        x, y = P(2.5, 150)
        f.text(x - 6, y - 14, 'O', size=22, color=GREEN)


def _v2_2_circuit(f, mode='uslovie'):
    T, B, L = 80, 355, 70
    right = 525 if mode != 'reshenie-2' else 300
    f.wire((L, T), (right, T)); f.wire((L, B), (right, B)); f.wire((L, T), (L, B))
    f.resistor(L, 215, vertical=True, L=110, W=28)
    if mode == 'reshenie-2':
        f.wire((180, T), (180, B))
        f.wire((300, T), (380, T)); f.wire((300, B), (380, B))
        f.terminal(380, T); f.terminal(380, B)
        f.resistor(260, B, L=90, W=28)
        f.node(180, T); f.node(180, B)
        f.text(84, 128, 'R2', size=28, bold=True); f.text(240, 335, 'R1', size=28, bold=True)
        return
    f.wire((180, T), (180, B))
    f.source_circle(180, 210, r=26)
    f.text(194, 164, '+E', size=28, bold=True); f.text(190, 268, '–', size=22, italic=False)
    f.resistor(270, B, L=110, W=28)
    f.node(180, T); f.node(180, B)
    f.text(84, 140, 'R2', size=28, bold=True); f.text(245, 335, 'R1', size=28, bold=True)
    if mode == 'uslovie':
        f.wire((405, T), (405, B)); f.wire((525, T), (525, B))
        f.meter(325, T, 'A', r=18)
        f.resistor(405, 215, vertical=True, L=110, W=28, nonlinear=True)
        f.meter(525, 210, 'V', r=18)
        f.node(405, T); f.node(405, B)
        f.text(398, 140, 'R', size=28, bold=True)
    else:  # схема холостого хода из решения: как в оригинале, с лишней вертикальной линией
        f.wire((340, T), (340, B)); f.wire((525, T), (525, B))
        f.meter(525, 215, 'V', r=18)
        f.arrow(105, 45, 55, 45, width=2); f.text(66, 35, 'I', size=26, bold=True, sub='2')
        f.arrow(230, 45, 285, 45, width=2); f.text(250, 35, 'I', size=26, bold=True, sub='1')
        f.arrow(225, 240, 225, 200, width=2); f.text(232, 232, 'I', size=26, bold=True, sub='0')


@fig('2324-v2-2')
def v2_2():
    f = Fig(1080, 440, 'Схема и график к задаче 2324-v2-2: слева R2 и параллельно источник E; сверху амперметр A, снизу резистор R1; справа нелинейный элемент R и вольтметр V параллельно. График ВАХ: I от 0 до 10 А, U от 0 до 200 В, кривая через (2,5; 150).')
    _v2_2_circuit(f)
    _vah_v2(f, 680)
    return f


@fig('2324-v2-2-reshenie')
def v2_2_r():
    f = Fig(580, 400, 'Схема холостого хода из решения 2324-v2-2: R2 и источник E параллельно, R1 в нижнем проводе, вольтметр V справа; токи I2 влево, I1 вправо, I0 вверх. Как в оригинале, между выводами вольтметра нарисована вертикальная линия.')
    _v2_2_circuit(f, mode='reshenie')
    return f


@fig('2324-v2-2-reshenie-2')
def v2_2_r2():
    f = Fig(1000, 440, 'График и схема из решения 2324-v2-2: на ВАХ красная нагрузочная прямая от (0; 200) до (10; 0), зелёная точка O при (2,5; 150); источник заменён проводом параллельно R2, к нижнему выводу через R1.')
    _vah_v2(f, 90, load=True)
    g = Fig(0, 0, '')
    _v2_2_circuit(g, mode='reshenie-2')
    shift = 560
    for part in g.wires + g.top:
        f.raw(f'<g transform="translate({shift} 0)">{part}</g>')
    return f


@fig('2324-v1-4')
def v1_4():
    f = Fig(500, 360, 'Рисунок к задачам 2324-v1-4 и 2324-v2-4: тонкое кольцо радиусом R с зарядом Q, вид сбоку — узкий эллипс с небольшим вырезом внизу слева; по оси кольца стержень, на нём справа заряд −q, стрелка от него к кольцу.')
    cx, cy, rx, ry = 82, 180, 28, 172
    pts = []
    for k in range(0, 361, 3):
        a = math.radians(k)
        pts.append((k, cx + rx * math.cos(a), cy - ry * math.sin(a)))
    seg1 = [(x, y) for k, x, y in pts if not (232 <= k <= 240)]
    d1 = [(x, y) for k, x, y in pts if k < 232]
    d2 = [(x, y) for k, x, y in pts if k > 240]
    for seg in (d1, d2):
        f.path('M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in seg), width=3.4)
    f.line(30, cy, 470, cy, width=1.8)
    f.arrow(400, cy, 318, cy, width=3.4, head=14)
    f.node(400, cy, r=8)
    f.text(28, 112, 'R', size=26, italic=False)
    f.text(122, 50, 'Q', size=26, italic=False)
    f.text(388, 128, '-q', size=26, italic=False)
    return f


@fig('2324-v1-5')
def v1_5():
    f = Fig(700, 420, 'Рисунок к задачам 2324-v1-5 и 2324-v2-5: на гладком столе два шара, левый разрезан на три части массой m, правый массой 3m; между ними пружина жёсткостью k; оба движутся вправо со скоростью v0; справа стенка; расстояние между центрами L, от центра правого шара до стенки S.')
    T = 300
    f.line(60, T, 640, T, width=2.4)
    f.line(640, T, 640, 90, width=2.4)
    f.hatch(60, T, 640, T, side='below', step=26, depth=22, color=SEC)
    f.hatch(640, 90, 640, T, side='right', step=26, depth=22, color=SEC)
    c1, c2, r = 135, 430, 58
    f.raw(f'<circle cx="{c1}" cy="{T - r}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    f.raw(f'<circle cx="{c2}" cy="{T - r}" r="{r}" fill="#fff" stroke="{INK}" stroke-width="2"/>')
    for yy in (T - r - 19, T - r + 19):
        dx = math.sqrt(r * r - (yy - (T - r)) ** 2)
        f.line(c1 - dx, yy, c1 + dx, yy, width=2)
    for yy in (T - r - 28, T - r + 7, T - r + 43):
        f.text(c1, yy, 'm', size=24, anchor='middle')
    f.text(c2, T - r + 8, '3m', size=24, anchor='middle')
    # пружина
    x, y0 = c1 + r, T - r
    pts = [(x, y0)]
    n = 7
    span = (c2 - r) - (c1 + r)
    for i in range(1, 2 * n):
        pts.append((x + span * i / (2 * n), y0 + (12 if i % 2 else -12)))
    pts.append((c2 - r, y0))
    f.smooth(pts, width=1.8)
    f.text((c1 + c2) / 2, T - r - 30, 'k', size=24, anchor='middle')
    for c in (c1, c2):
        f.line(c, 120, c, 380, color=SEC, width=1, dash='14 4 2 4')
        f.arrow(c + 28, 150, c + 82, 150, width=2)
        f.vec(c + 86, 148, 'v', size=22, sub='0')
    f.line(640, T, 640, 380, color=SEC, width=1)
    f.arrow(c1, 365, c2, 365, width=1.4, head=12, both=True)
    f.arrow(c2, 365, 640, 365, width=1.4, head=12, both=True)
    f.text((c1 + c2) / 2, 355, 'L', size=26, anchor='middle')
    f.text((c2 + 640) / 2, 355, 'S', size=26, anchor='middle')
    return f
