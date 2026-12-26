"""Build isolated task 14 inputs using only the standard library."""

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
PROMPT = """Solve the attached grade 11 physics problems independently.
Use only the supplied statements and images. Do not search for sources or
solutions. Compare descriptions with diagrams. Report conflicts and follow
the diagram. If data are insufficient, state assumptions and limits explicitly.
Give each problem number, 5–15 lines of reasoning, an answer with units,
a dimensional check and a limiting case. Check numbers in Python and report
the method and result. Flag any inaccessible diagram.
Submit one complete first draft in Markdown.
"""
# Seven repeats specify differences only. Each replacement is unique
# within its statement. Use each problem’s own figure link.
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
        raise ValueError("Recheck the statement version and all seven sets of differences")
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
            raise ValueError(f"Check the diagram for {key}")
        if url:
            name = url.strip().rsplit("/", 1)[-1]
            if not re.fullmatch(r"\d{4}-v[12]-[1-5]-uslovie\.png", name):
                raise ValueError(name)
            pictures[key] = name
        tasks[key] = body
    expected = {f"{year}-v{v}-{n}" for year in (2324, 2425, 2526)
                for v in (1, 2) for n in range(1, 6)}
    if tasks.keys() != expected or len(pictures) != 18:
        raise ValueError("Check the problem and figure inventory")
    images = {name: (IMAGES / name).read_bytes() for name in set(pictures.values())}
    if digest(inventory(images).encode()) != IMAGE_SHA:
        raise ValueError("Recheck the original image crops")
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
            pages.append(f"![Figure for {key}]({name})\n")
    files["start.md"] = "\n".join(pages).encode()
    return files


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="New directory outside the working copy")
    dest = parser.parse_args().directory.resolve()
    if dest.is_relative_to(ROOT):
        parser.error("Choose a directory outside the repository")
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
                raise ValueError("Archive verification failed")
        path.with_suffix(".sha256").write_text(inventory(files), encoding="utf-8")
        print(path.name, len(files), digest(path.read_bytes()))


if __name__ == "__main__":
    main()
