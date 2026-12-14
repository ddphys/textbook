"""Импорт перенесённых задач из ответов Gemini и ChatGPT (формат — shablon-gemini.md).

Запуск: python3 materials/shag-v-budushchee/zadachnik/import_vhod.py ФАЙЛ... [--zapis]
Без --zapis только проверяет и печатает отчёт. С --zapis переписывает site/src/content/zadachi/<id>.md
и кладёт рисунки в site/public/risunki/. Файлы с tekst: doslovno не трогает, кроме флага --zamenit.
"""
import re
import sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from zagotovki import OUT, SVG, index_rows, q  # noqa: E402

NET = 'нет в источнике'
FORBIDDEN = ['<image', 'base64', '<style', 'class=', 'filter', 'Gradient', 'matrix(', 'foreignObject', '<script', '@font-face']


def blocks(text):
    for m in re.finditer(r'^@@@ ЗАДАЧА (\S+)\s*\n(.*?)^@@@ КОНЕЦ \1\s*$', text, flags=re.M | re.S):
        yield m.group(1), m.group(2)


def sections(body):
    """Разделы `@@ ИМЯ[: значение]` по порядку; рисунки и сверки могут повторяться."""
    out = []
    for m in re.finditer(r'^@@ ([А-ЯЁ]+)(?::? ?([^\n]*))?\n?(.*?)(?=^@@ |\Z)', body, flags=re.M | re.S):
        out.append((m.group(1), (m.group(2) or '').strip(), m.group(3).strip()))
    return out


def check_svg(code, problems, where):
    if len(code.encode()) > 12 * 1024:
        problems.append(f'{where}: больше 12 КБ')
    for bad in FORBIDDEN:
        if bad in code:
            problems.append(f'{where}: запрещено {bad}')
    try:
        root = ET.fromstring(code)
    except ET.ParseError as e:
        problems.append(f'{where}: не разбирается как XML ({e})')
        return
    if root.get('role') != 'img' or not root.get('aria-label') or root.find('{http://www.w3.org/2000/svg}title') is None:
        problems.append(f'{where}: нужны role="img", aria-label и <title>')


def parse(tid, body, problems):
    task = {'id': tid, 'risunki': [], 'pometki': [], 'podozrenie': []}
    for name, value, text in sections(body):
        if name == 'НАЙДЕНА':
            task['najdena'] = value
        elif name == 'ГДЕ':
            task['gde'] = value
        elif name in ('УСЛОВИЕ', 'ОТВЕТ', 'РЕШЕНИЕ'):
            task[name] = '' if text == NET else text
            if name == 'ОТВЕТ' and value:
                if value == 'из решения':
                    task['otvet_iz_resheniya'] = True
                else:
                    problems.append(f'{tid}: после «@@ ОТВЕТ» допустимо только «: из решения»')
        elif name == 'КРИТЕРИИ':
            task['kriterii'] = []
            for line in text.splitlines() if text != NET else []:
                parts = [p.strip() for p in line.split(';;')]
                if len(parts) == 2 and parts[1].isdigit():
                    task['kriterii'].append({'opisanie': parts[0], 'bally': int(parts[1])})
                elif line.strip():
                    problems.append(f'{tid}: критерий не по формату: {line[:60]}')
        elif name == 'ЧИСЛА':
            task['chisla'] = []
            for line in text.splitlines() if text not in ('нет', NET) else []:
                parts = [p.strip() for p in line.split(';;')]
                try:
                    value_ = float(parts[1].replace(',', '.'))
                    digits = None if parts[3] == '-' else int(parts[3])
                    task['chisla'].append({'vopros': parts[0], 'znachenie': value_, 'edinica': parts[2] or None, 'okruglenie': digits})
                except (IndexError, ValueError):
                    problems.append(f'{tid}: число не по формату: {line[:60]}')
        elif name == 'РИСУНОК':
            kind = {'условие': 'uslovie', 'решение': 'reshenie'}.get(value)
            if not kind:
                problems.append(f'{tid}: у рисунка должно быть «условие» или «решение»')
                continue
            check_svg(text, problems, f'{tid} рисунок {value}')
            task['risunki'].append((kind, text))
        elif name == 'СВЕРКА':
            if 'расхождения: нет' not in text:
                problems.append(f'{tid}: сверка рисунка с расхождениями: {text[-120:]}')
        elif name == 'ПОМЕТКИ':
            for line in text.splitlines():
                line = line.strip()
                if line.startswith('ПОДОЗРЕНИЕ:'):
                    task['podozrenie'].append(line[len('ПОДОЗРЕНИЕ:'):].strip())
                elif line and line != 'нет':
                    task['pometki'].append(line)
    if task.get('najdena') not in ('да', 'нет', 'частично'):
        problems.append(f'{tid}: НАЙДЕНА должно быть да, нет или частично')
    if task.get('najdena') == 'да' and not task.get('УСЛОВИЕ'):
        problems.append(f'{tid}: найдена, но условие пустое')
    return task


def frontmatter(row, dubli, task, files):
    lines = ['---', f'nazvanie: {q(row["syuzhet"])}', f'razdel: {row["razdel"]}', 'istochnik:', '  vid: mgtu']
    for key in ('sezon', 'profil', 'variant', 'nomer', 'bally', 'ssylka', 'stranica', 'fajl'):
        if key == 'bally' and row[key] is None:
            lines.append('  bally: null')
        elif row[key] is not None:
            lines.append(f'  {key}: {q(row[key])}')
    if dubli:
        lines.append(f'dubli: {q(dubli)}')
    lines.append('tekst: ' + ('doslovno' if task.get('УСЛОВИЕ') else 'net'))
    if files:
        lines.append('risunki:')
        lines += [f'  - {{ fajl: {f}, chto: {c} }}' for f, c in files]
    if task.get('ОТВЕТ'):
        if task.get('otvet_iz_resheniya'):
            lines.append('otvet_iz_resheniya: true')
        lines.append(f'otvet_oficialnyj: {q(task["ОТВЕТ"])}')
    if task.get('РЕШЕНИЕ'):
        lines.append(f'reshenie_oficialnoe: {q(task["РЕШЕНИЕ"])}')
    if task.get('kriterii'):
        lines.append('kriterii:')
        lines += [f'  - {{ opisanie: {q(c["opisanie"])}, bally: {c["bally"]} }}' for c in task['kriterii']]
    if task.get('chisla') and not task['podozrenie']:
        lines.append('proverka:')
        for c in task['chisla']:
            lines.append(f'  - vopros: {q(c["vopros"])}')
            lines.append(f'    znachenie: {c["znachenie"]:g}')
            if c['edinica']:
                lines.append(f'    edinica: {q(c["edinica"])}')
            if c['okruglenie'] is not None:
                lines.append(f'    okruglenie: {c["okruglenie"]}')
    notes = list(task['pometki'])
    page = re.search(r'\d+', task.get('gde', ''))
    if page and row['stranica'] and int(page.group()) != row['stranica']:
        notes.append(f'В индексе страница {row["stranica"]}, при переносе найдена на странице {page.group()}.')
    if notes:
        lines.append(f'pometki: {q(" ".join(notes))}')
    if task['podozrenie']:
        lines.append(f'podozrenie: {q(" ".join(task["podozrenie"]))}')
    lines.append('---')
    return '\n'.join(lines) + '\n' + ('\n' + task['УСЛОВИЕ'] + '\n' if task.get('УСЛОВИЕ') else '')


def main(paths, write, replace):
    rows = {r['id']: r for r in index_rows()}
    dubli = defaultdict(list)
    for r in rows.values():
        m = re.match(r'^= (\S+)', r['syuzhet'])
        if m:
            dubli[m.group(1)].append(r['id'])
    problems, tasks = [], {}
    for path in paths:
        for tid, body in blocks(Path(path).read_text()):
            if tid not in rows or rows[tid]['syuzhet'].startswith('='):
                problems.append(f'{tid}: нет среди уникальных задач индекса')
                continue
            tasks[tid] = parse(tid, body, problems)  # более поздний файл заменяет ранний
    print(f'задач в файлах: {len(tasks)}, найдено: {sum(t.get("najdena") == "да" for t in tasks.values())}')
    for p in problems:
        print('  !', p)
    if not write:
        return
    written = 0
    broken = {p.split(':')[0].split()[0] for p in problems}
    for tid, task in tasks.items():
        path = OUT / f'{tid}.md'
        if tid in broken:
            print(f'  не записано {tid}: исправьте замечания выше')
            continue
        if 'tekst: doslovno' in path.read_text() and not replace:
            print(f'  пропущено {tid}: уже перенесено')
            continue
        files, count = [], defaultdict(int)
        for kind, code in task['risunki']:
            count[kind] += 1
            name = tid + ('' if kind == 'uslovie' else '-reshenie') + (f'-{count[kind]}' if count[kind] > 1 else '') + '.svg'
            (SVG / name).write_text(code.strip() + '\n')
            files.append((name, kind))
        path.write_text(frontmatter(rows[tid], dubli[tid], task, files))
        written += 1
    print(f'записано задач: {written}')


if __name__ == '__main__':
    args = sys.argv[1:]
    main([a for a in args if not a.startswith('--')], '--zapis' in args, '--zamenit' in args)
