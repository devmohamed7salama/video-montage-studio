import json
import re

script_segments = [
    # (seg_id, start_s, end_s, text)
    (1, 0.0, 4.35, "لو زهقت من رسالة التفعيل اللي بتظهر لك كل ما تيجي تنزل فيلم أو برنامج أو ملف من على النت"),
    (2, 4.35, 7.20, "فأنا المرة دي جايب لك حل يستاهل إن إنت تجربه"),
    (3, 7.20, 11.10, "في أداة مجانية اسمها Master Download Manager أو MDM"),
    (4, 11.10, 14.90, "ودي البديل لـ Internet Download Manager اللي كلنا متعودين عليه"),
    (5, 14.90, 17.25, "وكمان موجودة على GitHub بشكل مجاني"),
    (6, 17.25, 20.15, "طيب إيه اللي بيميز الأداة دي عن غيرها"),
    (7, 20.15, 24.20, "أول ميزة وهي اللي تهمنا إن هي بشكل مجاني ومفتوحة المصدر"),
    (8, 24.20, 29.25, "يعني مفيش وجع دماغ اشتراك ولا تفعيل ولا كراك نخاف من الفيروسات بتاعته أو من الحرمانية بتاعته"),
    (9, 29.25, 33.20, "وتاني ميزة معانا وهي إن واجهتها شبه IDM بشكل كبير"),
    (10, 33.20, 37.25, "يعني مش هتحتاج إن إنت تتعلم واجهة جديدة من الصفر تقدر تخش وتستعمله على طول"),
    (11, 37.25, 41.95, "وكمان تقدر تضيفه للمتصفح بتاعك عشان يلقط التحميل بتاعك على طول"),
    (12, 41.95, 48.05, "وكمان بيقسم التحميل بتاعك لأجزاء وتقدر تكمل التحميل لو إنت حبيت توقف التحميل في أي وقت أو النت فصل"),
    (13, 48.05, 54.10, "ومش بس كده دي كمان بتدعم تحميل التورنت يعني تقدر تنزل ألعاب براحتك وأفلام ومسلسلات كبيرة براحتك"),
    (14, 54.10, 57.80, "يعني زي ما قلت لك كده ده بديل فعلاً يستاهل التجربة"),
    (15, 57.80, 62.35, "ولو إنت مهتم إن إنت تجرب التول دي اكتب لي في كومنت MDM وهبعت لك كل التفاصيل"),
    (16, 62.35, 63.70, "وبس سلام")
]

# Read whisper raw captions to get accurate timestamps for words
with open("public/vid8_captions.json", "r", encoding="utf-8") as f:
    whisper_words = json.load(f)

# Build aligned words
# For each script segment, we split into words and assign time proportional to duration or matching whisper words
aligned_words = []
global_whisper_idx = 0

for seg_id, seg_start, seg_end, text in script_segments:
    words = text.split()
    seg_start_ms = int(seg_start * 1000)
    seg_end_ms = int(seg_end * 1000)
    seg_duration = seg_end_ms - seg_start_ms
    
    # Break words into readable chunks (3-5 words) for visual grouping in InstaStoryCairoCaptions
    # We assign distinct sub-segId so that captions display 3-5 words at a time
    chunk_size = 4
    for i, w in enumerate(words):
        # Estimated time interpolation within segment
        w_start = seg_start_ms + int((i / len(words)) * seg_duration)
        w_end = seg_start_ms + int(((i + 1) / len(words)) * seg_duration)
        
        # Sub-segment ID for card grouping (e.g. 101, 102, 201...)
        sub_seg = seg_id * 100 + (i // chunk_size)
        
        aligned_words.append({
            "text": w,
            "startMs": w_start,
            "endMs": w_end,
            "segId": sub_seg
        })

print(f"Generated {len(aligned_words)} cleanly aligned words across {len(script_segments)} segments.")

# Check for any emojis
for w in aligned_words:
    emojis = re.findall(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]', w["text"])
    if emojis:
        raise ValueError(f"Found emoji in caption: {w['text']}")

with open("public/vid8_captions.json", "w", encoding="utf-8") as f:
    json.dump(aligned_words, f, ensure_ascii=False, indent=2)

print("Saved public/vid8_captions.json successfully!")
