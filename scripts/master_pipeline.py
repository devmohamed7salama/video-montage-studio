#!/usr/bin/env python3
"""
الخط الإنتاجي الشامل (Master Video Montage Pipeline)
يقوم بـ:
1. توليد المؤثرات الصوتية القياسية (SFX) إن لم تكن موجودة
2. تنظيف وهندسة الصوت أو الفيديو الخام (inputs/ -> public/)
3. استخراج توقيت الكلمات للكابشن التفاعلي (public/captions.json)
4. تشغيل الرندر النهائي بأعلى جودة عبر Remotion
"""

import argparse
import os
import subprocess
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def run_step(desc: str, cmd: list[str], cwd: str = ROOT_DIR):
    print(f"\n==========================================")
    print(f"[*] {desc}")
    print(f"==========================================")
    res = subprocess.run(cmd, cwd=cwd, shell=(os.name == "nt"))
    if res.returncode != 0:
        print(f"[!] Step failed with code {res.returncode}")
        sys.exit(res.returncode)


def main():
    parser = argparse.ArgumentParser(description="Antigravity Master Video Montage Pipeline")
    parser.add_argument(
        "--mode",
        choices=["voiceover-reels", "voiceover-youtube", "talkinghead-reels", "talkinghead-youtube"],
        default="voiceover-reels",
        help="Select track and aspect ratio",
    )
    parser.add_argument("--input", default="", help="Optional custom input audio/video file")
    parser.add_argument("--skip-render", action="store_true", help="Prepare audio & captions without final render")
    args = parser.parse_args()

    # 1. Ensure SFX exist
    sfx_dir = os.path.join(ROOT_DIR, "public", "sfx")
    if not os.path.exists(os.path.join(sfx_dir, "whoosh.wav")):
        run_step("Generating Studio SFX", [sys.executable, "scripts/generate_sfx.py"])

    # 2. Clean Audio/Video if input is present
    default_input = (
        os.path.join(ROOT_DIR, "inputs", "raw_cam.mp4")
        if args.mode.startswith("talkinghead")
        else os.path.join(ROOT_DIR, "inputs", "voiceover.wav")
    )
    input_file = args.input or default_input
    clean_output = (
        os.path.join(ROOT_DIR, "public", "clean_video.mp4")
        if args.mode.startswith("talkinghead")
        else os.path.join(ROOT_DIR, "public", "clean_audio.wav")
    )

    if os.path.exists(input_file):
        run_step(
            f"Mastering Audio/Video ({os.path.basename(input_file)})",
            [sys.executable, "scripts/clean_audio.py", "--input", input_file, "--output", clean_output],
        )
        run_step(
            "Extracting Word-Level Arabic/English Captions (Faster-Whisper)",
            [sys.executable, "scripts/transcribe_words.py", "--input", clean_output],
        )
    else:
        run_step(
            "Ensuring Captions JSON is initialized",
            [sys.executable, "scripts/transcribe_words.py"],
        )

    if args.skip_render:
        print("\n[Pipeline] Preparation complete! Ready for Remotion Studio or final render.")
        return

    comp_map = {
        "voiceover-reels": ("VoiceOverReels", "outputs/voiceover_reels_1080x1920_60fps.mp4"),
        "voiceover-youtube": ("VoiceOverYouTube", "outputs/voiceover_youtube_1920x1080_60fps.mp4"),
        "talkinghead-reels": ("TalkingHeadReels", "outputs/talkinghead_reels_1080x1920_60fps.mp4"),
        "talkinghead-youtube": ("TalkingHeadYouTube", "outputs/talkinghead_youtube_1920x1080_60fps.mp4"),
    }
    comp_id, out_file = comp_map[args.mode]
    os.makedirs(os.path.join(ROOT_DIR, "outputs"), exist_ok=True)

    run_step(
        f"Rendering Final 60FPS Video ({comp_id} -> {out_file})",
        ["npx", "remotion", "render", "src/index.ts", comp_id, out_file, "--codec=h264", "--crf=17"],
    )
    print(f"\n[SUCCESS] Video rendered at highest quality: {os.path.join(ROOT_DIR, out_file)}")


if __name__ == "__main__":
    main()

