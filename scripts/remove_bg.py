#!/usr/bin/env python3
"""
عزل الخلفية بالذكاء الاصطناعي (AI Background Removal) للصور أو لقطات المتحدث
يستخدم مكتبة rembg (ONNX Runtime) لفصل الشخص عن الخلفية لعمل تأثير Text-Behind-Subject.
"""

import argparse
import os
import sys

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def remove_image_background(input_path: str, output_path: str):
    from rembg import remove

    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    with open(input_path, "rb") as i:
        input_data = i.read()
        output_data = remove(input_data)
    with open(output_path, "wb") as o:
        o.write(output_data)
    print(f"[Rembg] Saved transparent PNG -> {output_path}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Remove image background using AI (rembg)")
    parser.add_argument("--input", required=False, help="Input image path")
    parser.add_argument(
        "--output",
        default=os.path.join(ROOT_DIR, "public", "generated", "cutout.png"),
        help="Output transparent PNG path",
    )
    args = parser.parse_args()

    if not args.input or not os.path.exists(args.input):
        print("[Rembg] Usage: python scripts/remove_bg.py --input inputs/attachments/photo.jpg --output public/generated/cutout.png")
        sys.exit(0)

    remove_image_background(args.input, args.output)

