#!/usr/bin/env python3
"""
تنظيف وهندسة الصوت أو الفيديو الخام وإزالة السكتات الطويلة عبر FFmpeg
- يطبق فلاتر: Highpass (80Hz), Lowpass (14kHz), Noise Reduction (afftdn), Compressor, Loudnorm (-14 LUFS)
- يزيل السكتات الطويلة اختيارياً مع الحفاظ على نفس طبيعي.
"""

import argparse
import os
import subprocess
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def run_ffmpeg(cmd: list[str]):
    print(f"[FFmpeg] Running: {' '.join(cmd)}")
    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        print(f"[FFmpeg Error]: {result.stderr}", file=sys.stderr)
        sys.exit(result.returncode)


def clean_audio_or_video(
    input_path: str,
    output_path: str,
    remove_silence: bool = True,
    silence_threshold_db: int = -38,
    min_silence_duration: float = 0.45,
):
    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    ext = os.path.splitext(output_path)[1].lower()

    audio_filters = [
        "highpass=f=80",
        "lowpass=f=14500",
        "afftdn=nf=-25",
        "acompressor=threshold=-18dB:ratio=3:attack=15:release=150:makeup=2",
        "loudnorm=I=-14:TP=-1.5:LRA=11",
    ]
    if remove_silence and ext in [".wav", ".mp3", ".m4a", ".aac"]:
        audio_filters.append(
            f"silenceremove=stop_periods=-1:stop_duration={min_silence_duration}:stop_threshold={silence_threshold_db}dB:window=0.05"
        )

    af_chain = ",".join(audio_filters)

    if ext in [".mp4", ".mov", ".mkv"]:
        cmd = [
            "ffmpeg",
            "-y",
            "-i",
            input_path,
            "-af",
            af_chain,
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "320k",
            "-ar",
            "48000",
            output_path,
        ]
    else:
        cmd = [
            "ffmpeg",
            "-y",
            "-i",
            input_path,
            "-af",
            af_chain,
            "-ar",
            "48000",
            "-ac",
            "2",
            output_path,
        ]

    run_ffmpeg(cmd)
    print(f"[Audio Mastering] Saved mastered output to: {output_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Clean and master audio/video via FFmpeg")
    parser.add_argument(
        "--input",
        default=os.path.join(ROOT_DIR, "inputs", "voiceover.wav"),
        help="Input audio or video file path",
    )
    parser.add_argument(
        "--output",
        default=os.path.join(ROOT_DIR, "public", "clean_audio.wav"),
        help="Output cleaned file path",
    )
    parser.add_argument(
        "--keep-silence",
        action="store_true",
        help="Do not trim silences automatically",
    )
    args = parser.parse_args()

    if not os.path.exists(args.input):
        print(f"[Info] Input file not found at {args.input}. Place your file in inputs/ first.")
        sys.exit(0)

    clean_audio_or_video(
        input_path=args.input,
        output_path=args.output,
        remove_silence=not args.keep_silence,
    )

