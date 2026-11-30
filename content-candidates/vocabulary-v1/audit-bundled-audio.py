"""Inventory the exact bundled speech used by the local vocabulary lessons and game."""

import argparse
import json
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
VOCABULARY = ROOT / "content-candidates/vocabulary-v1"
ASSETS = ROOT / "assets/vocabulary-fixtures"
GAME_WORDS = {
    "bong": "bóng", "gau": "gấu", "xe": "xe", "banh": "bánh",
    "sua": "sữa", "ly": "ly", "meo": "mèo", "cho": "chó",
    "ca": "cá", "me": "mẹ", "chim": "chim", "ba": "ba",
    "vit": "vịt", "lon": "lợn", "bo": "bò", "tho": "thỏ",
}


def audit(catalog):
    rows = []

    def add(path, role, transcript, topic, entry_id, locale="vi-VN"):
        with wave.open(str(path), "rb") as wav:
            rate = wav.getframerate()
            if wav.getnchannels() != 1 or wav.getsampwidth() != 2 or wav.getnframes() == 0:
                raise ValueError(f"Expected nonempty mono PCM16 WAV: {path}")
            duration = round(1000 * wav.getnframes() / rate)
        rows.append({
            "topic": topic, "entryId": entry_id, "role": role, "locale": locale,
            "transcript": transcript, "path": path.relative_to(ROOT).as_posix(),
            "durationMs": duration, "sampleRateHz": rate, "pronunciationReview": "pending",
        })

    for topic in catalog["topics"]:
        for entry in topic["entries"]:
            fixture = entry["localFixture"]
            label = entry.get("spokenText", entry["label"]).lower()
            if topic["id"] == "topic-32":
                word = entry["label"].removesuffix(f" ({entry['spokenText']})")
                add(ROOT / fixture["instructionAudio"], "instruction_child", word,
                    topic["title"], entry["id"], locale="en-US")
                continue
            if topic["id"] == "topic-01":
                key = fixture["lessonId"].removeprefix("fixture_lesson_animal_")
                path = ASSETS / f"{key}-choose-vi.wav"
                transcript = f"Tìm hình con {label}."
            elif topic["id"] == "topic-02":
                key = fixture["lessonId"].removeprefix("fixture_lesson_produce_")
                path = ASSETS / f"produce-{key}-choose-vi.wav"
                transcript = f"Tìm hình {label}."
            else:
                path = ROOT / fixture["instructionAudio"]
                transcript = f"Tìm {label}." if label.startswith("hình ") else f"Tìm hình {label}."
                if entry["id"] == "topic-03-12":
                    transcript = "Chọn hình tròn."
            add(path, "instruction_child", transcript, topic["title"], entry["id"])

    for key, text in GAME_WORDS.items():
        add(ASSETS / f"{key}-vi.wav", "canonical_target", text, "Nghe chọn hình", f"target_{key}")
    return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Write review manifest to this JSON file.")
    args = parser.parse_args()
    catalog = json.loads((VOCABULARY / "catalog.json").read_text(encoding="utf-8"))
    clips = audit(catalog)
    args.output.write_text(json.dumps(clips, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Checked {len(clips)} WAV files. Pronunciation review is pending.")
