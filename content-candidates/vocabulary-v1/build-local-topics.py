"""Normalize a reviewed atlas and generate the local lesson registry from complete topics."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / "content-candidates/vocabulary-v1/catalog.json"
MEDIA = ROOT / "assets/vocabulary-fixtures/catalog"
REGISTRY = ROOT / "src/features/lessonRuntime/expandedVocabulary.generated.ts"

def axis_boundaries(image, cells):
    from statistics import pstdev
    height = image.height
    strip = image.resize((128, height))
    boundaries = [0]
    pixels = strip.load()
    for cell in range(1, cells):
        center = height * cell // cells
        tolerance = max(3, height // cells // 11)
        def seam_score(y):
            light = [sum(pixels[x, y]) / 3 for x in range(strip.width)]
            return pstdev(light) + .18 * abs(240 - sum(light) / len(light)) + .10 * abs(y - center)
        boundaries.append(min(range(center - tolerance, center + tolerance + 1), key=seam_score))
    return boundaries + [height]

def split_atlas(topic, source, columns, rows, order):
    from PIL import Image, ImageOps
    image = Image.open(source).convert("RGB")
    if columns * rows != 20:
        raise ValueError("Atlas must have twenty cells")
    if sorted(order) != list(range(1, 21)):
        raise ValueError("Atlas map must use each index once")
    MEDIA.mkdir(parents=True, exist_ok=True)
    ys = axis_boundaries(image, rows)
    xs = axis_boundaries(image.transpose(Image.Transpose.TRANSPOSE), columns)
    for index, position in enumerate(order, 1):
        column = (position - 1) % columns
        row = (position - 1) // columns
        x0, x1 = xs[column:column+2]
        y0, y1 = ys[row:row+2]
        margin = max(2, round(min(x1-x0, y1-y0) * (.055 if topic == "topic-32" else .035)))
        bottom = margin + (round((y1-y0) * .05) if topic == "topic-21" and row == 3 else 0)
        tile = image.crop((x0+margin, y0+margin, x1-margin, y1-bottom))
        tile = ImageOps.contain(tile, (384, 384), Image.Resampling.LANCZOS)
        background = Image.new("RGB", (400, 400), "#fff4dd")
        background.paste(tile, ((400-tile.width)//2, (400-tile.height)//2))
        background.save(MEDIA / f"{topic}-{index:02}.jpg", quality=87, optimize=True)

def sync():
    catalog = json.loads(CATALOG.read_text(encoding="utf-8"))
    topics = []
    for topic in catalog["topics"][2:]:
        entries = topic["entries"]
        for entry in entries:
            entry.pop("localFixture", None)
        sources = []
        for entry in entries:
            key = entry["id"].replace("-", "_")
            stem = MEDIA / entry["id"]
            image, audio = stem.with_suffix(".jpg"), stem.with_suffix(".wav")
            if not image.is_file() or not audio.is_file():
                break
            meaning = entry["spokenText"] if topic["id"] == "topic-32" else None
            suffix = f" ({meaning})"
            if meaning and not entry["label"].endswith(suffix):
                raise ValueError(f"Invalid English label: {entry['id']}")
            label = entry["label"].removesuffix(suffix) if meaning else entry["label"].lower()
            sources.append((image, audio, key, label, meaning))
        if len(sources) != len(entries):
            continue
        rows = []
        for entry, (image, audio, key, label, meaning) in zip(entries, sources, strict=True):
            item_id = f"item-{entry['id']}"
            image_path = image.relative_to(ROOT).as_posix()
            audio_path = audio.relative_to(ROOT).as_posix()
            diagram = (topic["id"] in {"topic-03", "topic-08", "topic-24", "topic-30"}
                or entry["id"] in {"topic-17-15", "topic-17-16", "topic-17-17", "topic-17-18",
                                   "topic-17-19", "topic-17-20", "topic-28-03", "topic-31-04",
                                   "topic-31-13", "topic-31-14"})
            entry["localFixture"] = {
                "illustration": image_path,
                "illustrationSource": "deterministic_diagram" if diagram else "imagegen_candidate",
                "lessonId": f"fixture_lesson_{key}",
                "instructionAudio": audio_path,
            }
            quoted = lambda value: json.dumps(value, ensure_ascii=False)
            meaning_field = f" vietnameseMeaning: {quoted(meaning)}," if meaning else ""
            rows.append(
                f"    {{ key: {quoted(key)}, itemId: {quoted(item_id)}, label: {quoted(label)},"
                f"{meaning_field}"
                f' illustration: require("../../../{image_path}") as number,'
                f' instruction: require("../../../{audio_path}") as number }},'
            )
        title = {"topic-04": "Gia đình mở rộng"}.get(
            topic["id"], topic["title"]
        )
        topics.append(
            '  { id: "sample-' + topic["id"] + '", title: ' +
            json.dumps(title, ensure_ascii=False) +
            ', items: [\n' + '\n'.join(rows) + '\n  ] },'
        )
    CATALOG.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    REGISTRY.write_text(
        "/* eslint-disable @typescript-eslint/no-require-imports -- Static Metro assets. Generated by build-local-topics.py. */\n"
        "export type ExpandedVocabularyItem = { key: string; itemId: string; label: string; vietnameseMeaning?: string; illustration: number; instruction: number };\n"
        "export const expandedVocabularyTopics: readonly { id: string; title: string; items: readonly ExpandedVocabularyItem[] }[] = [\n" +
        "\n".join(topics) + "\n];\n", encoding="utf-8"
    )
    print(f"{len(topics)}/30 expanded local topics have all images and audio")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--atlas", nargs=2, metavar=("TOPIC", "PATH"))
    parser.add_argument("--columns", type=int, default=4)
    parser.add_argument("--rows", type=int, default=5)
    parser.add_argument("--order", default=",".join(map(str, range(1, 21))))
    args = parser.parse_args()
    if args.atlas:
        topic, path = args.atlas
        if not re.fullmatch(r"topic-(?:0[3-9]|[12]\d|3[012])", topic):
            raise ValueError("Unknown expanded topic")
        split_atlas(topic, path, args.columns, args.rows, [int(n) for n in args.order.split(",")])
    else:
        sync()
