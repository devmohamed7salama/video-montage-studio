import json
import re
import subprocess
import numpy as np
from faster_whisper import WhisperModel


def detect_cuts(video_path: str):
    """Detect real camera jump cuts using ffmpeg scdet filter."""
    cmd = [
        "ffmpeg", "-nostdin", "-i", video_path,
        "-vf", "scdet=threshold=12",
        "-f", "null", "-"
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    cuts = []
    for line in res.stderr.splitlines():
        if "lavfi.scd.time:" in line:
            m = re.search(r"lavfi\.scd\.time:\s*([0-9.]+)", line)
            s = re.search(r"lavfi\.scd\.score:\s*([0-9.]+)", line)
            if m:
                t = float(m.group(1))
                score = float(s.group(1)) if s else 0.0
                if 0.4 < t < 51.8:
                    cuts.append((round(t, 2), round(score, 2)))
    print("Detected camera cuts:", cuts)
    with open("public/vid9_jump_cuts.json", "w", encoding="utf-8") as f:
        json.dump([{"time": t, "score": sc} for t, sc in cuts], f, indent=2)
    return cuts


def transcribe_vid9():
    print("Loading Faster-Whisper model 'small'...")
    model = WhisperModel("small", device="cpu", compute_type="int8")

    input_path = "public/vid9_master.mp4"
    print(f"Decoding audio from {input_path}...")
    ffmpeg_cmd = [
        "ffmpeg", "-nostdin", "-threads", "0",
        "-i", input_path, "-f", "s16le", "-ac", "1",
        "-acodec", "pcm_s16le", "-ar", "16000", "-"
    ]
    out = subprocess.run(ffmpeg_cmd, capture_output=True, check=True).stdout
    audio_np = np.frombuffer(out, np.int16).flatten().astype(np.float32) / 32768.0

    prompt = (
        "تخيل معايا كده إن أنا عملت ويب سايت بيتكلم أيوه زي ما بقول لك كده ويب سايت بيتكلم "
        "يعني مش مجرد صفحات ومحتوى وخلاص ده موقع بيحكي عن نفسه ومش بس بيتكلم ده أنا كمان حطيت وشي جوه الويب سايت "
        "وتقدر تحركه وتدوس عليه يفتح لك السوشيال ميديا بتاعتي كمان ومش بس كده ده أنا لسه بفكر أخليه يلعب كورة كمان "
        "وده يبقى البورتفوليو الجديد بتاعي والفكرة جات لي من حاجة بسيطة ليه كل المواقع لازم تبقى بأنيميشن مبهر "
        "وحركات كتير ومحتوى كتير العين تتوه فيه طيب ليه ما نعملش الحاجة تبقى بسيطة وهادية وأنا بقى جات لي الفكرة "
        "إن أنا كمان أخليها تتكلم بدل ما تقعد تقرأ سطر بسطر وتتوه وسط المحتوى بتاع الويب سايت "
        "لأ تخلي الويب سايت هو اللي يحكي لك إيه اللي مكتوب وده بالظبط اللي أنا عملته في البورتفوليو بتاعي "
        "اللي تقدر تشوفه من اللينك في البايو ولو أنت مهتم إن أنت يبقى عندك ويب سايت بيتكلم سيب لي كومنت وهبعت لك كل التفاصيل وبس سلام"
    )
    print("Transcribing with word timestamps...")
    segments, _ = model.transcribe(
        audio_np,
        language="ar",
        word_timestamps=True,
        initial_prompt=prompt,
        vad_filter=True,
    )

    words_raw = []
    seg_idx = 1
    for segment in segments:
        print(f"[SEG {segment.start:.2f}s -> {segment.end:.2f}s] {segment.text.strip()}")
        if segment.words:
            cur_seg_words = []
            for w in segment.words:
                wt = w.word.strip()
                cleaned = re.sub(r'^[،,.\-!?؟]+|[،,.\-!?؟]+$', '', wt)
                cleaned = re.sub(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]', '', cleaned).strip()
                if not cleaned:
                    continue
                cur_seg_words.append({
                    "text": cleaned,
                    "startMs": int(round(w.start * 1000)),
                    "endMs": int(round(w.end * 1000)),
                })

            chunk_size = 4
            for i in range(0, len(cur_seg_words), chunk_size):
                chunk = cur_seg_words[i:i + chunk_size]
                for item in chunk:
                    item["segId"] = seg_idx
                    words_raw.append(item)
                seg_idx += 1

    with open("public/vid9_captions.json", "w", encoding="utf-8") as f:
        json.dump(words_raw, f, ensure_ascii=False, indent=2)

    print(f"Saved {len(words_raw)} words to public/vid9_captions.json")


if __name__ == "__main__":
    detect_cuts("public/vid9_master.mp4")
    transcribe_vid9()
