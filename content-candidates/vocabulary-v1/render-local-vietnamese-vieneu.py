"""Stage local Vietnamese vocabulary audio with the VieNeu Nano preset voice."""

import argparse
import json
from pathlib import Path
import runpy
import wave

import numpy as np
import soxr
from vieneu import Vieneu

AUDIT = runpy.run_path(str(Path(__file__).with_name("audit-bundled-audio.py")))
RATE = 22050
VOICE = "Trúc Ly"


def speech_samples(model, transcript, speed):
    audio = model.infer(transcript, voice=VOICE, speed=speed, seed=42)
    samples = soxr.resample(audio, model.sample_rate, RATE)
    active = np.flatnonzero(np.abs(samples) > 0.0055)
    if not len(active):
        raise ValueError(f"No speech signal for {transcript!r}")
    margin = round(RATE * 0.06)
    return samples[max(0, active[0] - margin):active[-1] + margin + 1]


def write_clip(model, row, path):
    ending = round(RATE * (0.36 if row["role"] == "instruction_child" else 0.24))
    speed = 0.82
    samples = speech_samples(model, row["transcript"], speed)
    limit = 3 * RATE - ending
    if len(samples) > limit:
        samples = speech_samples(model, row["transcript"], speed * len(samples) / limit * 1.08)
    if len(samples) > limit:
        raise ValueError(f"Clip exceeds 3 seconds: {row['entryId']}")
    pause = max(ending, 2 * RATE - len(samples))
    gain = min(1.0, 0.88 / np.max(np.abs(samples)))
    pcm = np.pad(np.rint(samples * gain * 32767).astype("<i2"), (0, pause))
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes(pcm.tobytes())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path, help="VieNeu Nano ONNX model directory")
    parser.add_argument("staging", type=Path)
    parser.add_argument("entry_ids", nargs="*")
    args = parser.parse_args()
    catalog = json.loads((AUDIT["VOCABULARY"] / "catalog.json").read_text(encoding="utf-8"))
    rows = [row for row in AUDIT["audit"](catalog) if row["locale"] == "vi-VN"]
    if args.entry_ids:
        rows = [row for row in rows if row["entryId"] in args.entry_ids]
        if set(args.entry_ids) != {row["entryId"] for row in rows}:
            raise ValueError("Unknown Vietnamese entry ID")
    model = Vieneu(mode="v3nano", onnx_dir=str(args.model), threads=4)
    for index, row in enumerate(rows, start=1):
        write_clip(model, row, args.staging / row["path"])
        if index % 25 == 0 or index == len(rows):
            print(f"Rendered {index}/{len(rows)} clips.", flush=True)


if __name__ == "__main__":
    main()
