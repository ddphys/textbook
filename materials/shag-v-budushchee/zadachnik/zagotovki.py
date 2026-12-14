"""Заготовки банка задач и задания для Gemini.

Запуск из корня репозитория: python3 materials/shag-v-budushchee/zadachnik/zagotovki.py
- site/src/content/zadachi/<id>.md — по файлу на уникальную задачу индекса. Готовые файлы не трогает.
  Задачи 2023/24–2025/26 заполняет из принятых дословных текстов materials/.../text/.
- docs/tasks/15/gemini-NN.md — задания для чатов Gemini из shablon-gemini.md.
"""
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
TEXT = ROOT / 'materials/shag-v-budushchee/text'
OUT = ROOT / 'site/src/content/zadachi'
SVG = ROOT / 'site/public/risunki'
TASKS = ROOT / 'docs/tasks/15'
HERE = Path(__file__).resolve().parent

RAZDEL = {'механика': 'mehanika', 'МКТ и термодинамика': 'termodinamika', 'электродинамика': 'elektrodinamika',
          'оптика': 'optika', 'квантовая физика': 'kvantovaya', 'другое': 'drugoe'}
GOTOVO = ('2324', '2425', '2526')  # сезоны, уже перенесённые дословно

# Чаты Gemini: задачи сгруппированы по исходным PDF, чтобы каждому чату хватало одного-двух файлов.
CHATY = [
    ('1415', 0, 30), ('1415', 30, None), ('1516', 0, 33), ('1516', 33, None), ('1617', 0, None),
    ('1819zh', 0, None), ('1819tit+1718', 0, None), ('1920+2021', 0, None), ('1213+2122+2223', 0, None),
]


def q(value):
    return json.dumps(value, ensure_ascii=False)


def index_rows():
    rows = []
    for line in (TEXT / 'index.md').read_text().splitlines():
        if not re.match(r'^\| \d{4}-', line):
            continue
        c = [x.strip() for x in line.strip().strip('|').split('|')]
        tid, season, profile, variant, number, points, section, plot = c[:8]
        link = re.search(r'\]\((https?://[^)#\s]+)(?:#page=(\d+))?\)', c[12])
        inner = re.search(r'`([^`]+)`', c[12])
        page = link.group(2) or (re.search(r'с\. (\d+)', c[12]) or [None, None])[1]
        rows.append(dict(id=tid, sezon=season, profil=profile, variant=variant, nomer=int(number),
                         bally=None if points == 'не указано' else int(points), razdel=RAZDEL[section],
                         syuzhet=plot, ssylka=link.group(1), stranica=int(page) if page else None,
                         fajl=inner.group(1) if inner else None, priyom=c[8]))
    return rows


def season_texts():
    """Разделы задач из принятых файлов сезонов: условие, ответ, решение, критерии, пометки."""
    tasks = {}
    for season in GOTOVO:
        text = (TEXT / f'{season}.md').read_text()
        for block in re.split(r'^## (?=\d{4}-)', text, flags=re.M)[1:]:
            head, _, rest = block.partition('\n')
            tid = head.split()[0]
            parts = dict(re.findall(r'^### ([^\n]+)\n(.*?)(?=^### |\Z)', rest, flags=re.M | re.S))
            tasks[tid] = parts
    return tasks


def doslovno(section):
    """Убрать наши описания рисунков: это не текст олимпиады."""
    paras = [p.strip() for p in re.split(r'\n\s*\n', section or '') if p.strip()]
    return '\n\n'.join(p for p in paras if not p.startswith('Рисунок'))


def kriterii(section):
    out = []
    for line in (section or '').splitlines():
        cells = [x.strip() for x in line.strip().strip('|').split('|')] if line.startswith('|') else []
        # Таблицы бывают «описание | балл» и «№ | описание | балл».
        if len(cells) >= 2 and re.fullmatch(r'\d+', cells[-1]):
            out.append({'opisanie': cells[-2], 'bally': int(cells[-1])})
    return out


# У второго варианта тот же рисунок, что у первого (сверено с PDF).
TOT_ZHE_RISUNOK = {'2526-v2-2': '2526-v1-2', '2324-v2-5': '2324-v1-5', '2425-v2-4': '2425-v1-4'}
# Отдельного «Ответа» в источнике нет: ответ собран из конечных выражений решения.
OTVET_IZ_RESHENIYA = {'2324-v1-3', '2324-v1-4', '2324-v1-5', '2324-v2-5'}


def risunki(tid):
    found = []
    src = TOT_ZHE_RISUNOK.get(tid, tid)
    if (SVG / f'{src}.svg').exists():
        found.append((f'{src}.svg', 'uslovie'))
    for f in sorted(SVG.glob(f'{tid}-reshenie*.svg')):
        found.append((f.name, 'reshenie'))
    return found


def zagotovka(row, dubli, texts):
    lines = ['---', f'nazvanie: {q(row["syuzhet"])}', f'razdel: {row["razdel"]}', 'istochnik:', '  vid: mgtu']
    for key in ('sezon', 'profil', 'variant', 'nomer', 'bally', 'ssylka', 'stranica', 'fajl'):
        if row[key] is not None or key == 'bally':
            lines.append(f'  {key}: {q(row[key])}' if key != 'bally' or row[key] is not None else '  bally: null')
    if dubli:
        lines.append(f'dubli: {q(dubli)}')
    t = texts.get(row['id'])
    body = ''
    if t:
        body = doslovno(t.get('Условие'))
        lines.append('tekst: doslovno')
        figs = risunki(row['id'])
        if figs:
            lines.append('risunki:')
            lines += [f'  - {{ fajl: {f}, chto: {c} }}' for f, c in figs]
        answer = doslovno(t.get('Ответ (официальный)'))
        if answer:
            if row['id'] in OTVET_IZ_RESHENIYA or row['id'].startswith('2425-'):
                lines.append('otvet_iz_resheniya: true')
            lines.append(f'otvet_oficialnyj: {q(answer)}')
        solution = doslovno(t.get('Решение (официальное)'))
        if solution and solution != 'нет':
            lines.append(f'reshenie_oficialnoe: {q(solution)}')
        crit = kriterii(t.get('Критерии'))
        if crit:
            lines.append('kriterii:')
            lines += [f'  - {{ opisanie: {q(c["opisanie"])}, bally: {c["bally"]} }}' for c in crit]
        notes = (t.get('Пометки') or '').strip()
        if notes:
            lines.append(f'pometki: {q(notes)}')
    else:
        lines.append('tekst: net')
    lines.append('---')
    return '\n'.join(lines) + '\n' + ('\n' + body + '\n' if body else '')


def chat_key(row):
    s = row['id'][:4]
    if s == '1819':
        return '1819zh' if 'zhuk' in row['ssylka'] else '1819tit'
    return s


def main():
    rows = index_rows()
    unique = [r for r in rows if not r['syuzhet'].startswith('=')]
    dubli = defaultdict(list)
    for r in rows:
        m = re.match(r'^= (\S+)', r['syuzhet'])
        if m:
            dubli[m.group(1)].append(r['id'])
    texts = season_texts()
    OUT.mkdir(parents=True, exist_ok=True)
    made = 0
    for r in unique:
        path = OUT / f'{r["id"]}.md'
        if not path.exists():
            path.write_text(zagotovka(r, dubli[r['id']], texts))
            made += 1
    print(f'уникальных {len(unique)}, новых заготовок {made}, с текстом {sum(r["id"] in texts for r in unique)}')

    by_key = defaultdict(list)
    for r in unique:
        if r['id'][:4] not in GOTOVO:
            by_key[chat_key(r)].append(r)
    template = (HERE / 'shablon-gemini.md').read_text()
    TASKS.mkdir(parents=True, exist_ok=True)
    total = 0
    for n, (keys, start, end) in enumerate(CHATY, 1):
        chunk = [r for k in keys.split('+') for r in by_key[k]][start:end]
        total += len(chunk)
        files = []
        for r in chunk:
            f = r['ssylka'] + (f' → файл `{r["fajl"]}` внутри архива' if r['fajl'] else '')
            if f not in files:
                files.append(f)
        table = ['| id | Сезон | Вариант | № | Баллы | Стр. | О чём (для поиска, не для текста) |', '| --- | --- | --- | --- | --- | --- | --- |']
        for r in chunk:
            table.append(f'| {r["id"]} | {r["sezon"]} | {r["variant"]} | {r["nomer"]} | {r["bally"] or "не указано"} | {r["stranica"] or "?"} | {r["syuzhet"]} |')
        text = (template.replace('{{N}}', f'{n:02d}').replace('{{COUNT}}', str(len(chunk)))
                .replace('{{FILES}}', '\n'.join(f'{i}. {f}' for i, f in enumerate(files, 1)))
                .replace('{{TABLE}}', '\n'.join(table)))
        (TASKS / f'gemini-{n:02d}.md').write_text(text)
    rest = sum(len(v) for v in by_key.values())
    assert total == rest, (total, rest)
    print(f'чатов Gemini {len(CHATY)}, задач в них {total}')


if __name__ == '__main__':
    main()
