"""Render Vietnamese local fixtures with a Piper model into a staging directory."""

import argparse
import json
from pathlib import Path
import runpy
import wave

import numpy as np
from piper import PiperVoice, SynthesisConfig

AUDIT = runpy.run_path(str(Path(__file__).with_name("audit-bundled-audio.py")))


def render_clip(voice, transcript, final_pause_ms):
    config = SynthesisConfig(length_scale=1.75, noise_scale=0.22, noise_w_scale=0.30,
                             volume=0.88)
    chunks = list(voice.synthesize(transcript, syn_config=config, include_alignments=False))
    if not chunks:
        raise ValueError(f"No speech produced for {transcript!r}")
    rate = chunks[0].sample_rate
    # Sentence boundaries only. Keep each short command or vocabulary word together.
    gap = np.zeros(round(rate * 0.28), dtype=np.int16)
    segments = []
    for chunk in chunks:
        if chunk.sample_rate != rate:
            raise ValueError("Voice changed sample rate during synthesis.")
        samples = chunk.audio_int16_array
        voiced = np.flatnonzero(np.abs(samples.astype(np.int32)) > 180)
        if len(voiced) == 0:
            raise ValueError(f"Silent speech segment for {transcript!r}")
        margin = round(rate * 0.06)
        segments.append(samples[max(0, voiced[0] - margin):voiced[-1] + margin + 1])
        segments.append(gap)
    speech = np.concatenate(segments[:-1])
    pause = max(round(rate * final_pause_ms / 1000), 2 * rate - len(speech))
    if len(speech) + pause > 3 * rate:
        raise ValueError(f"Clip exceeds 3 seconds: {transcript!r}")
    samples = np.concatenate((speech, np.zeros(pause, dtype=np.int16)))
    return rate, samples.astype("<i2", copy=False)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", type=Path)
    parser.add_argument("staging", type=Path)
    parser.add_argument("entry_ids", nargs="*")
    args = parser.parse_args()
    catalog = json.loads((AUDIT["VOCABULARY"] / "catalog.json").read_text(encoding="utf-8"))
    rows = [row for row in AUDIT["audit"](catalog) if row["locale"] == "vi-VN"]
    if args.entry_ids:
        rows = [row for row in rows if row["entryId"] in args.entry_ids]
        if set(args.entry_ids) != {row["entryId"] for row in rows}:
            raise ValueError("Unknown Vietnamese entry ID")
    voice = PiperVoice.load(args.model)
    for index, row in enumerate(rows, start=1):
        pause = 360 if row["role"] == "instruction_child" else 240
        rate, samples = render_clip(voice, row["transcript"], pause)
        path = args.staging / row["path"]
        path.parent.mkdir(parents=True, exist_ok=True)
        with wave.open(str(path), "wb") as wav:
            wav.setparams((1, 2, rate, 0, "NONE", "not compressed"))
            wav.writeframes(samples.tobytes())
        if index % 50 == 0 or index == len(rows):
            print(f"Rendered {index}/{len(rows)} clips.", flush=True)


if __name__ == "__main__":
    main()
