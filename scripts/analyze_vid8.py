import os
import json
import subprocess
import numpy as np
from scipy import signal
import wave
import re

def run_cmd(cmd):
    print("Running:", cmd)
    res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if res.returncode != 0:
        print("STDERR:", res.stderr)
        raise RuntimeError(f"Command failed: {cmd}\n{res.stderr}")
    return res.stdout

def get_audio_offset(video_path, mp3_path):
    print("Extracting audio from video and mp3 for cross-correlation...")
    vid_wav = "scratch/temp_vid_audio.wav"
    mp3_wav = "scratch/temp_mp3_audio.wav"
    os.makedirs("scratch", exist_ok=True)
    
    # Extract 30 seconds of mono 16kHz audio from both
    run_cmd(f'ffmpeg -y -i "{video_path}" -t 30 -ac 1 -ar 16000 "{vid_wav}"')
    run_cmd(f'ffmpeg -y -i "{mp3_path}" -t 30 -ac 1 -ar 16000 "{mp3_wav}"')
    
    def load_wav(p):
        with wave.open(p, 'rb') as w:
            frames = w.readframes(w.getnframes())
            return np.frombuffer(frames, dtype=np.int16).astype(np.float32)
            
    v_data = load_wav(vid_wav)
    m_data = load_wav(mp3_wav)
    
    # Cross-correlation
    min_len = min(len(v_data), len(m_data))
    v_data = v_data[:min_len]
    m_data = m_data[:min_len]
    
    v_data -= np.mean(v_data)
    m_data -= np.mean(m_data)
    
    # Use scipy fftconvolve / correlate
    corr = signal.correlate(v_data, m_data, mode='full')
    lag = np.argmax(corr) - (len(m_data) - 1)
    offset_sec = lag / 16000.0
    print(f"Calculated audio offset (video - mp3): {offset_sec:.4f} seconds ({lag} samples)")
    return offset_sec

def mux_master_video(video_path, mp3_path, offset_sec, out_path):
    print(f"Muxing {out_path} with offset {offset_sec:.4f}s...")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    
    if abs(offset_sec) < 0.005:
        audio_filter = ""
        itsoffset_arg = ""
    elif offset_sec > 0:
        delay_ms = int(offset_sec * 1000)
        audio_filter = f'-af "adelay={delay_ms}|{delay_ms}"'
        itsoffset_arg = ""
    else:
        start_trim = abs(offset_sec)
        itsoffset_arg = f'-ss {start_trim}'
        audio_filter = ""
        
    cmd = (
        f'ffmpeg -y -i "{video_path}" {itsoffset_arg} -i "{mp3_path}" '
        f'-map 0:v:0 -map 1:a:0 {audio_filter} '
        f'-r 30 -fps_mode cfr -c:v libx264 -preset veryfast -crf 16 -bf 0 -g 15 '
        f'-pix_fmt yuv420p -c:a aac -b:a 256k -shortest "{out_path}"'
    )
    run_cmd(cmd)
    print(f"Master video written to {out_path}")

def detect_jump_cuts_ffmpeg(video_path, out_json):
    print("Detecting scene cuts with ffmpeg...")
    # ffmpeg scene detection
    cmd = f'ffmpeg -i "{video_path}" -filter_complex "select=\'gt(scene,0.22)\',metadata=print" -f null -'
    res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    
    pts_times = []
    # parse pts_time from ffmpeg stderr/stdout
    output = res.stderr + "\n" + res.stdout
    for line in output.splitlines():
        if "pts_time:" in line:
            m = re.search(r'pts_time:([0-9\.]+)', line)
            if m:
                pts_times.append(float(m.group(1)))
                
    jump_cuts = []
    filtered_times = []
    for t in pts_times:
        if t < 0.3:
            continue
        if not filtered_times or (t - filtered_times[-1]) >= 0.6:
            filtered_times.append(t)
            frame = int(round(t * 30.0))
            jump_cuts.append({
                "frame": frame,
                "time": round(t, 2),
                "diff": 15.0,
                "ratio": 5.0
            })
            
    print(f"Detected {len(jump_cuts)} jump cuts: {[jc['time'] for jc in jump_cuts]}")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(jump_cuts, f, indent=2)
    return jump_cuts

def generate_contact_sheet(video_path, out_sheet):
    print("Generating contact sheet...")
    cmd = f'ffmpeg -y -i "{video_path}" -vf "fps=1/3,scale=270:480,tile=6x4" -frames:v 1 "{out_sheet}"'
    run_cmd(cmd)
    print(f"Contact sheet saved to {out_sheet}")

def extract_reference_faces(video_path, out_dir):
    print("Extracting representative face frames...")
    os.makedirs(out_dir, exist_ok=True)
    timestamps = [2.0, 8.0, 15.0, 25.0, 35.0, 45.0, 55.0]
    for idx, ts in enumerate(timestamps):
        out_f = os.path.join(out_dir, f"vid8_face_ref_{idx+1}.jpg")
        cmd = f'ffmpeg -y -ss {ts} -i "{video_path}" -frames:v 1 -q:v 2 "{out_f}"'
        run_cmd(cmd)

if __name__ == "__main__":
    vid_in = "inputs/vid8/vid8.mp4"
    mp3_in = "inputs/vid8/vid8.MP3"
    master_out = "public/vid8_master.mp4"
    jump_json = "public/vid8_jump_cuts.json"
    contact_sheet = "scratch/vid8_contact_sheet.jpg"
    
    offset = get_audio_offset(vid_in, mp3_in)
    mux_master_video(vid_in, mp3_in, offset, master_out)
    detect_jump_cuts_ffmpeg(master_out, jump_json)
    generate_contact_sheet(master_out, contact_sheet)
    extract_reference_faces(master_out, "scratch/vid8_faces")
    print("Audio sync and video mux completed successfully!")
