import json
import re

SEGMENTS = [
    (0.00, 2.70, "تخيل معايا كده إن أنا عملت ويب سايت بيتكلم"),
    (2.70, 5.06, "أيوه زي ما بقول لك كده ويب سايت بيتكلم"),
    (5.06, 8.96, "يعني مش مجرد صفحات ومحتوى وخلاص ده موقع بيحكي عن نفسه"),
    (8.96, 12.34, "ومش بس بيتكلم ده أنا كمان حطيت وشي جوه الويب سايت"),
    (12.34, 16.10, "وتقدر تحركه وتدوس عليه يفتح لك السوشيال ميديا بتاعتي كمان"),
    (16.10, 18.96, "ومش بس كده ده أنا لسه بفكر أخليه يلعب كورة كمان"),
    (18.96, 21.34, "وده يبقى البورتفوليو الجديد بتاعي"),
    (21.34, 28.22, "والفكرة جات لي من حاجة بسيطة ليه كل المواقع لازم تبقى بأنيميشن مبهر وحركات كتير ومحتوى كتير"),
    (28.22, 31.94, "العين تتوه فيه طيب ليه مانعملش الحاجة تبقى بسيطة وهادية"),
    (31.94, 34.76, "وأنا بقى جات لي الفكرة إن أنا كمان أخليها تتكلم"),
    (34.76, 36.54, "بدل ما تقعد تقرأ سطر بسطر"),
    (36.54, 41.66, "وتتوه وسط المحتوى بتاع الويب سايت لأ تخلي الويب سايت هو اللي يحكي لك إيه اللي مكتوب"),
    (41.66, 46.06, "وده بالضبط اللي أنا عملته في البورتفوليو بتاعي اللي تقدر تشوفه من اللينك في البايو"),
    (46.06, 50.98, "ولو أنت مهتم إن أنت يبقى عندك ويب سايت بيتكلم سيب لي كومنت وهبعت لك كل التفاصيل"),
    (50.98, 51.74, "وبس سلام"),
]

words_out = []
seg_id = 1

for start_s, end_s, text in SEGMENTS:
    tokens = [t.strip() for t in text.split() if t.strip()]
    total_chars = sum(max(2, len(t)) for t in tokens)
    dur_ms = int(round((end_s - start_s) * 1000))
    cur_ms = int(round(start_s * 1000))

    # Split into chunks of 4 words
    for i in range(0, len(tokens), 4):
        chunk = tokens[i:i + 4]
        for tok in chunk:
            weight = max(2, len(tok)) / total_chars
            w_dur = max(120, int(round(dur_ms * weight)))
            w_end = min(int(round(end_s * 1000)), cur_ms + w_dur)
            words_out.append({
                "text": tok,
                "startMs": cur_ms,
                "endMs": w_end,
                "segId": seg_id,
            })
            cur_ms = w_end
        seg_id += 1

with open("public/vid9_captions.json", "w", encoding="utf-8") as f:
    json.dump(words_out, f, ensure_ascii=False, indent=2)

print(f"Aligned {len(words_out)} words across {seg_id - 1} caption segments -> public/vid9_captions.json")
