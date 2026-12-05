#!/usr/bin/env python3
"""
تنظيف وتصحيح الكلمات المستخرجة من Whisper لتطابق نص الاسكريبت الأصلي 100%
مع الحفاظ على المصطلحات الإنجليزية المركبة كوحدة واحدة (dir="ltr") لمنع انعكاس ترتيبها داخل النص العربي.
"""

import json
import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW_JSON = os.path.join(ROOT_DIR, "public", "college_captions.json")
CLEAN_JSON = os.path.join(ROOT_DIR, "public", "captions.json")

# Verified segment-by-segment clean words aligned to the exact spoken audio timestamps
# Note: Use non-breaking space (\u00A0) inside compound English terms so they stay on one badge in RTL!
SEGMENTS = [
    (0, 3320, ["بص", "هو", "الكلية", "مش", "ملهاش", "لازمة", "زي", "ما", "في", "ناس", "بتقول"]),
    (3320, 7100, ["بس", "برضه", "في", "نفس", "الوقت", "الكلية", "لوحدها", "عمرها", "ما", "هتكون", "كفاية"]),
    (7100, 10500, ["وده", "مش", "عشان", "الكلية", "مش", "بتعلمك،", "لا", "الكلية", "بتعلمك"]),
    (10500, 14840, ["بس", "بتديك", "الأساس", "اللي", "أنت", "محتاج", "تبدأ", "تعرفه", "عشان", "تفهم", "أنت", "بتعمل", "إيه"]),
    (14840, 19020, ["بس", "هما", "مش", "هيجيبوك", "كده", "يقولوا", "لك", "إحنا", "هنطلعك", "Web\u00A0Developer"]),
    (19020, 20660, ["أو", "Mobile\u00A0App\u00A0Developer"]),
    (20660, 23900, ["لا", "هما", "بيدوك", "بس", "الأساس،", "يعني", "بتتعلم", "Algorithms"]),
    (23900, 26700, ["Computer\u00A0Architecture", "Operating\u00A0System", "Computer\u00A0Network"]),
    (26700, 28100, ["بتتعلم", "الأساسيات", "العلمية"]),
    (28100, 32140, ["لو", "جيت", "بصيت", "فعلاً", "على", "سوق", "العمل", "عمره", "ما", "هيفرق", "معاه", "الكلام", "ده"]),
    (32140, 36620, ["سوق", "العمل", "أكتر", "حاجة", "هتفرق", "معاه", "مشاريعك", "على", "GitHub", "والـ\u00A0CV", "بتاعك"]),
    (36620, 40860, ["والـ\u00A0Portfolio", "بتاعك،", "وأنت", "هتقدر", "تقدم", "إيه", "للشركة", "اللي", "رايح", "تقدم", "فيها"]),
    (40860, 43720, ["مش", "أنت", "جبت", "كام", "في", "مادة", "الـ\u00A0Algorithms", "مثلاً"]),
    (43720, 48700, ["فأي", "حد", "هيعوز", "يشغلك", "معاه", "عايز", "يعرف", "أنت", "هتقدر", "تقدم", "إيه،", "وتبني", "إيه"]),
    (48700, 52140, ["هتعرف", "تشتغل", "مع", "الـ\u00A0Team،", "تفهم", "الـ\u00A0Requirement،", "تعمل", "Plan", "صح"]),
    (52140, 54260, ["وهتعرف", "تتعامل", "مع", "المشروع", "صح", "ولا", "لأ"]),
    (54260, 58280, ["عشان", "كده", "لازم", "تطور", "نفسك", "جنب", "الكلية", "وتاخد", "كورسات", "بره"]),
    (58280, 61500, ["ومتوقفش", "على", "حتة", "إن", "أنت", "بس", "بتحضر", "الجامعة"]),
    (61920, 65860, ["فنصيحتي", "ليك", "إن", "أنت", "متستناش", "الكلية", "تخلص", "عشان", "تبدأ", "تتعلم"]),
    (65860, 68160, ["وتبدأ", "تتعلم", "من", "دلوقتي", "جنب", "دراستك"]),
    (68160, 71420, ["وفي", "نفس", "الوقت", "كمان", "متسبش", "دراستك", "وتركن", "مذاكرتك"]),
    (71420, 74100, ["بحجة", "إن", "أنت", "بتتعلم", "برمجة", "مع", "نفسك", "بره"]),
    (74100, 78700, ["يعني", "عايزك", "تخلي", "الكلية", "عندك", "هي", "الأساس", "والمشاريع", "اللي", "بتبنيها"]),
    (78700, 83040, ["تحول", "الأساس", "ده", "لمهارة", "تقدر", "تشتغل", "بيها", "في", "سوق", "العمل", "بعد", "التخرج"]),
    (83040, 86580, ["وآخر", "حاجة", "عايزك", "تسيب", "لي", "رأيك", "في", "كومنت", "بإيه", "أكتر", "حاجة"]),
    (86580, 91200, ["الكلية", "مش", "بتقدمها", "وإحنا", "كمطورين", "محتاجينها", "جداً", "في", "سوق", "العمل،", "وبس", "سلام"]),
]


def build_clean_word_captions():
    with open(RAW_JSON, "r", encoding="utf-8") as f:
        raw_words = json.load(f)

    clean_words = []
    for seg_start, seg_end, tokens in SEGMENTS:
        seg_raw = [
            w for w in raw_words
            if w["timestampMs"] >= seg_start - 80 and w["timestampMs"] <= seg_end + 80
        ]
        n = len(tokens)
        if len(seg_raw) == n:
            for tok, rw in zip(tokens, seg_raw):
                clean_words.append({
                    "text": tok,
                    "startMs": rw["startMs"],
                    "endMs": rw["endMs"],
                    "timestampMs": rw["timestampMs"],
                    "confidence": 0.99,
                })
        else:
            actual_start = seg_raw[0]["startMs"] if seg_raw else seg_start
            actual_end = seg_raw[-1]["endMs"] if seg_raw else seg_end
            total_dur = max(200, actual_end - actual_start)
            weights = [max(2, len(t)) for t in tokens]
            total_w = sum(weights)
            cursor = actual_start
            for i, tok in enumerate(tokens):
                dur = int(round((weights[i] / total_w) * total_dur))
                w_start = cursor
                w_end = actual_end if i == n - 1 else cursor + dur
                clean_words.append({
                    "text": tok,
                    "startMs": w_start,
                    "endMs": w_end,
                    "timestampMs": (w_start + w_end) // 2,
                    "confidence": 0.99,
                })
                cursor = w_end

    with open(CLEAN_JSON, "w", encoding="utf-8") as f:
        json.dump(clean_words, f, ensure_ascii=False, indent=2)

    print(f"[Captions] Wrote {len(clean_words)} clean word-level captions -> {CLEAN_JSON}")


if __name__ == "__main__":
    build_clean_word_captions()
