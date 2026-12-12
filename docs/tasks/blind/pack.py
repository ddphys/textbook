"""Сборка изолированных входов задания 14. Только стандартная библиотека."""

import argparse
from hashlib import sha256
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[3]
CONDITIONS = ROOT / "docs/tasks/14-usloviya-2023-26.md"
IMAGES = ROOT / "materials/shag-v-budushchee/risunki/originaly"
TEXT_SHA = "0443c0c23e25c5b03b626d8e32dd678de21cb1fd27b0dcb84481985d5632868e"
IMAGE_SHA = "02bcfb2b148a0ba8597d0351bcecfc622703ff75cc4767c31dc2d68657f9f1f2"
PROMPT = """Решите приложенные задачи по физике для 11 класса самостоятельно.
Используйте только приложенные условия и изображения. Не ищите источники или
разборы. Сверяйте описание с рисунком, при расхождении укажите его и опирайтесь
на рисунок. Если данных недостаточно, явно запишите допущения и границы вывода.
Для каждой задачи приведите номер, ход решения в 5–15 строк, ответ с единицами,
проверку размерности и предельного случая. Числа проверьте кодом Python, укажите
метод и результат проверки. Если рисунок недоступен, сообщите об этом.
Сдайте одну полную первую версию в Markdown.
"""
# В источнике семь повторов даны только различиями. Подстановки однозначны
# внутри соответствующего условия. Рисунки берутся по собственным ссылкам.
CHANGES = {
    "2324-v2-3": [("L_0=0{,}2", "L_0=0{,}1"), ("V_0=0{,}15", "V_0=0{,}20"),
                  (r"L_{\text{MIN}}=2", r"L_{\text{MIN}}=1{,}5")],
    "2324-v2-4": [("1/71", "1/69"), ("колечко $m=1", "колечко массы $m=2"),
                  ("q=-4.0", "q=-3.0"), ("L_0=0.5", "L_0=0.4")],
    "2425-v2-5": [("L=0{,}5", "L=0{,}6")],
    "2526-v2-1": [("$2m$", "$3m$")],
    "2526-v2-3": [("Q=0{,}20", "Q=0{,}4"), ("N=20", "N=30"), ("m=20", "m=40"),
                  ("q=2{,}0", "q=4{,}0")],
    "2526-v2-4": [("N_2=2", "N_2=3"), ("N_3=13", "N_3=9")],
    "2526-v2-5": [("2000", "2500"), ("F=0{,}40", "F=0{,}28")],
}


def digest(data):
    return sha256(data).hexdigest()


def inventory(files):
    return "".join(f"{digest(data)}  {name}\n" for name, data in sorted(files.items()))


def inputs():
    data = CONDITIONS.read_bytes()
    if digest(data) != TEXT_SHA:
        raise ValueError("Повторно проверьте версию условий и все семь наборов отличий")
    tasks, pictures = {}, {}
    for block in data.decode().split("\n## ")[1:]:
        title, body = block.split("\n", 1)
        key, _, base = title.partition(" = ")
        body, _, url = body.partition("Вырезка рисунка из оригинала: ")
        if base:
            body = tasks[base]
            for old, new in CHANGES[key]:
                if body.count(old) != 1:
                    raise ValueError((key, old))
                body = body.replace(old, new)
            if key == "2324-v2-3":
                phrase = "Ответ приведите в электрон-вольтах, округлив до сотых."
                body = body.replace(phrase + " ", "").replace("Излучением пренебречь.",
                                                            "Излучением пренебречь. " + phrase)
        else:
            body = body.split("### Условие\n", 1)[1].strip()
            body = body.replace("тот же, что в 2324-v1-5. ", "").replace("как в 2526-v1-2 — ", "")
        if re.search(r"https?:|Отличия|решени|критери|\d{4}-v[12]-", body, re.I):
            raise ValueError(key)
        if bool(url) == ("Рисунок: нет." in body):
            raise ValueError(f"Проверьте рисунок {key}")
        if url:
            name = url.strip().rsplit("/", 1)[-1]
            if not re.fullmatch(r"\d{4}-v[12]-[1-5]-uslovie\.png", name):
                raise ValueError(name)
            pictures[key] = name
        tasks[key] = body
    expected = {f"{year}-v{v}-{n}" for year in (2324, 2425, 2526)
                for v in (1, 2) for n in range(1, 6)}
    if tasks.keys() != expected or len(pictures) != 18:
        raise ValueError("Проверьте состав")
    images = {name: (IMAGES / name).read_bytes() for name in set(pictures.values())}
    if digest(inventory(images).encode()) != IMAGE_SHA:
        raise ValueError("Повторно проверьте оригинальные вырезки")
    return tasks, pictures, images


def assemble(count):
    tasks, pictures, images = inputs()
    pages = [PROMPT]
    files = {}
    for key in sorted(tasks)[:count]:
        pages.append(f"## {key}\n\n{tasks[key]}\n")
        if key in pictures:
            name = pictures[key]
            files[name] = images[name]
            pages.append(f"![Рисунок к {key}]({name})\n")
    files["start.md"] = "\n".join(pages).encode()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Новый каталог вне рабочей копии")
    dest = parser.parse_args().directory.resolve()
    if dest.is_relative_to(ROOT):
        parser.error("Выберите каталог вне репозитория")
    bundles = {n: assemble(n) for n in (10, 30)}
    dest.mkdir(parents=True, exist_ok=False)
    for count, files in bundles.items():
        path = dest / f"input-{count}.zip"
        with ZipFile(path, "x") as archive:
            for name, content in sorted(files.items()):
                archive.writestr(ZipInfo(name), content)
        with ZipFile(path) as archive:
            if set(archive.namelist()) != files.keys() or any(
                    archive.read(k) != v for k, v in files.items()):
                raise ValueError("Архив не прошёл проверку")
        path.with_suffix(".sha256").write_text(inventory(files), encoding="utf-8")
        print(path.name, len(files), digest(path.read_bytes()))


if __name__ == "__main__":
    main()
