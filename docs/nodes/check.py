"""Редакционный контроль. Запуск: python docs/nodes/check.py (SymPy, NumPy).

Для решателя этот файл закрыт до первой сдачи. Здесь нет голосов.
"""

import numpy as np
import sympy as sp


def network(fixed, resistors, meters):
    """Узловой расчёт при малом конечном сопротивлении каждого прибора."""
    unknown = sorted({v for a, b, _ in resistors + meters for v in (a, b)} - fixed.keys())
    index = {name: i for i, name in enumerate(unknown)}
    matrix = np.zeros((len(index), len(index)))
    rhs = np.zeros(len(index))
    for a, b, r in resistors + meters:
        for node, other in [(a, b), (b, a)]:
            if node in fixed:
                continue
            i = index[node]
            matrix[i, i] += 1 / r
            if other in fixed:
                rhs[i] += fixed[other] / r
            else:
                matrix[i, index[other]] -= 1 / r
    voltage = fixed | dict(zip(unknown, np.linalg.solve(matrix, rhs)))
    return [(voltage[a] - voltage[b]) / r for a, b, r in meters]


def rail(emfs, resistances, split, voltage, current):
    """Точно по общей шине и численно по двум её частям с прибором между ними."""
    u = sp.Symbol('u')
    terms = [(u - e) / r for e, r in zip(emfs, resistances, strict=True)]
    result, = sp.solve(sum(terms), u)
    assert result == voltage
    assert -sum(terms[:split]).subs(u, result) == current
    assert sum(terms[split:]).subs(u, result) == current
    # Каждый последовательный источник перенесён к общему обратному проводу.
    edges = [('l' if i < split else 'r', i, r) for i, r in enumerate(resistances)]
    check(dict(enumerate(emfs)), edges, [('l', 'r')], [current])


def check(fixed, edges, pairs, target):
    for r in (1e-4, 1e-6):
        actual = network(fixed, edges, [(a, b, r) for a, b in pairs])
        np.testing.assert_allclose(actual, np.array(target, dtype=float), atol=1e-7, rtol=3*r)


def worksheets():
    """Открытая сверка листа 01 и соседних задач на листах 42 и 46."""
    q = sp.Rational
    # R принято за единицу. Вольтметр подключён между m и b, ток не отбирает.
    m, b = sp.symbols('m b')
    potentials = sp.solve([m + (m-b), b + (b-m) + (b-9)], (m, b))
    assert (b-m).subs(potentials) == q(9, 5)
    # Независимый от выбора единиц сопротивления результат при конечном R_V >> R.
    for r in (1, 1000):
        rv = r * 1e8
        current, = network({'p': 9, 'n': 0},
            [('n','m',r), ('m','b',r), ('n','b',r), ('b','p',r)], [('b','m',rv)])
        np.testing.assert_allclose(current * rv, 1.8)

    k, length = sp.symbols('k length', positive=True)
    weight = q(200, 1000) * 10
    pull = q(4, 10) * weight
    spring = sp.solve([k*(q(100, 1000)-length) - pull,
                       k*(q(115, 1000)-length) - weight], (k, length), dict=True)
    assert pull == q(4, 5) and spring == [{k: 80, length: q(9, 100)}]

    # Относительные координаты v = V/V₀, p = P/P₀.
    v, p = sp.symbols('v p', positive=True)
    crossing = sp.solve([v*p-3, (p-1)*2-(v-1)*2], (v, p), dict=True)
    assert crossing == [{v: sp.sqrt(3), p: sp.sqrt(3)}]
    assert 2 * 10 / 5 == 4  # Н / (Н/см)
    pressure_change = 100 * (1 / (1 - q(5, 1000)) - 1)
    assert round(float(pressure_change), 1) == 0.5


if __name__ == '__main__':
    worksheets()
    Q = sp.Rational
    rail([12, 4, 0], [2, 4, 4], 1, 7, Q(5, 2))
    rail([12, 4, 0], [2, 4, 4], 2, 7, Q(7, 4))
    rail([12, -4, 0], [2, 4, 4], 1, 5, Q(7, 2))
    rail([12, -4, 0], [2, 4, 4], 2, 5, Q(5, 4))
    # Для нижней шины направление слева направо противоположно верхней.
    rail([100, 60, 200, 0], [10, 4, 5, 4], 2, Q(325, 4), -Q(55, 16))
    rail([-100, 50, 200, 0], [10, 25, 16, 10], 2, Q(1800, 121), -Q(1220, 121))
    r = sp.Symbol('r', positive=True)
    assert sp.solve(Q(40,4) - Q(100,5) + 100/r, r) == [10]
    assert sp.solve(10 - 2 - 200/r, r) == [25]
    a, b = sp.symbols('a b')
    bridge = sp.solve([(a-12)/2 + a/6 + (a-b)/4, (b-12)/6 + b/2 + (b-a)/4], (a, b))
    assert ((a-b)/4).subs(bridge) == Q(6, 7)
    np.testing.assert_allclose(network({'p': 12, 'n': 0},
        [('p','a',2), ('a','n',6), ('p','b',6), ('b','n',2)], [('a','b',4)]), [6/7])

    # Нейтральные номера из плана наблюдения. p и n — выводы питания.
    check({'p': 30, 'n': 0}, [('n','a',10), ('a','b',10), ('b','p',10), ('n','b',10)],
          [('p','a')], [4])
    check({'p': 12, 'n': 0}, [('n','a',1), ('a','b',2), ('b','p',2)],
          [('p','a'), ('b','n')], [18,12])
    check({'p': 12, 'n': 0}, [('p','l',1), ('p','n',3), ('l','a',6), ('l','b',3),
                              ('a','n',2), ('b','n',2)], [('b','a')], [0.5])
    check({'p': 9, 'n': 0}, [('n','a',1), ('n','b',1), ('a','b',1), ('b','p',4)],
          [('b','a')], [1])
    print('Проверены глава, диагностика, четыре схемы и соседние задания.')
