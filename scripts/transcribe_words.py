#!/usr/bin/env python3
"""
استخراج التوقيت الزمني لكل كلمة (Word-Level Timestamps) باستخدام Faster-Whisper
يحول ملف الصوت أو الفيديو إلى ملف JSON متوافق مع @remotion/captions في public/captions.json
يدعم اللغة العربية والمصطلحات الإنجليزية بدقة عالية.
"""

import argparse
import json
import os
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def transcribe_to_remotion_captions(
    input_path: str,
    output_json: str,
    model_size: str = "small",
    language: str = "ar",
    initial_prompt: str = "",
):
    import subprocess
    import numpy as np
    from faster_whisper import WhisperModel

    print(f"[Whisper] Loading Faster-Whisper model '{model_size}'...")
    model = WhisperModel(model_size, device="cpu", compute_type="int8")

    print(f"[Whisper] Decoding audio '{input_path}' to 16kHz mono PCM via FFmpeg...")
    ffmpeg_cmd = [
        "ffmpeg",
        "-nostdin",
        "-threads", "0",
        "-i", input_path,
        "-f", "s16le",
        "-ac", "1",
        "-acodec", "pcm_s16le",
        "-ar", "16000",
        "-"
    ]
    out = subprocess.run(ffmpeg_cmd, capture_output=True, check=True).stdout
    audio_np = np.frombuffer(out, np.int16).flatten().astype(np.float32) / 32768.0

    print(f"[Whisper] Transcribing '{input_path}' (language={language})...")
    segments, info = model.transcribe(
        audio_np,
        language=language if language != "auto" else None,
        word_timestamps=True,
        initial_prompt=initial_prompt or None,
        vad_filter=True,
    )

    captions = []
    for segment in segments:
        if segment.words:
            for w in segment.words:
                word_text = w.word.strip()
                if not word_text:
                    continue
                captions.append(
                    {
                        "text": word_text,
                        "startMs": int(round(w.start * 1000)),
                        "endMs": int(round(w.end * 1000)),
                        "timestampMs": int(round(((w.start + w.end) / 2) * 1000)),
                        "confidence": round(float(w.probability), 3),
                    }
                )

    os.makedirs(os.path.dirname(os.path.abspath(output_json)), exist_ok=True)
    with open(output_json, "w", encoding="utf-8") as f:
        json.dump(captions, f, ensure_ascii=False, indent=2)

    print(f"[Whisper] Extracted {len(captions)} word-level timestamps -> {output_json}")
    return captions


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Extract word-level timestamps with Faster-Whisper")
    parser.add_argument(
        "--input",
        default=os.path.join(ROOT_DIR, "public", "clean_audio.wav"),
        help="Path to audio or video file",
    )
    parser.add_argument(
        "--output",
        default=os.path.join(ROOT_DIR, "public", "captions.json"),
        help="Path to output Remotion captions JSON",
    )
    parser.add_argument("--model", default="small", help="Whisper model size (tiny, base, small, medium, large-v3)")
    parser.add_argument("--lang", default="ar", help="Language code (ar, en, auto)")
    parser.add_argument("--prompt", default="", help="Optional script prompt to guide terminology")
    args = parser.parse_args()

    if not os.path.exists(args.input):
        print(f"[Info] Audio file not found at {args.input}. Generating sample Arabic captions.json instead...")
        sample_captions = [
            {"text": "أهلاً", "startMs": 200, "endMs": 600, "timestampMs": 400, "confidence": 0.99},
            {"text": "بك", "startMs": 600, "endMs": 850, "timestampMs": 725, "confidence": 0.99},
            {"text": "في", "startMs": 850, "endMs": 1050, "timestampMs": 950, "confidence": 0.99},
            {"text": "استوديو", "startMs": 1050, "endMs": 1550, "timestampMs": 1300, "confidence": 0.99},
            {"text": "المونتاج", "startMs": 1550, "endMs": 2100, "timestampMs": 1825, "confidence": 0.99},
            {"text": "البرمجي", "startMs": 2100, "endMs": 2650, "timestampMs": 2375, "confidence": 0.99},
            {"text": "عبر", "startMs": 2650, "endMs": 2950, "timestampMs": 2800, "confidence": 0.99},
            {"text": "Antigravity!", "startMs": 2950, "endMs": 3700, "timestampMs": 3325, "confidence": 0.99},
            {"text": "نحول", "startMs": 3900, "endMs": 4350, "timestampMs": 4125, "confidence": 0.99},
            {"text": "الصوت", "startMs": 4350, "endMs": 4800, "timestampMs": 4575, "confidence": 0.99},
            {"text": "والكود", "startMs": 4800, "endMs": 5300, "timestampMs": 5050, "confidence": 0.99},
            {"text": "إلى", "startMs": 5300, "endMs": 5600, "timestampMs": 5450, "confidence": 0.99},
            {"text": "أنميشن", "startMs": 5600, "endMs": 6150, "timestampMs": 5875, "confidence": 0.99},
            {"text": "احترافي", "startMs": 6150, "endMs": 6750, "timestampMs": 6450, "confidence": 0.99},
            {"text": "بأعلى", "startMs": 6750, "endMs": 7250, "timestampMs": 7000, "confidence": 0.99},
            {"text": "جودة", "startMs": 7250, "endMs": 7750, "timestampMs": 7500, "confidence": 0.99},
            {"text": "60FPS.", "startMs": 7750, "endMs": 8500, "timestampMs": 8125, "confidence": 0.99}
        ]
        os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
        with open(args.output, "w", encoding="utf-8") as f:
            json.dump(sample_captions, f, ensure_ascii=False, indent=2)
        print(f"[Whisper] Wrote sample captions -> {args.output}")
        sys.exit(0)

    transcribe_to_remotion_captions(
        input_path=args.input,
        output_json=args.output,
        model_size=args.model,
        language=args.lang,
        initial_prompt=args.prompt,
    )

