#!/usr/bin/env python3
"""
توليد مؤثرات صوتية احترافية (SFX) للمونتاج والأنميشن برمجياً
Generates studio-quality motion graphics SFX (whoosh, pop, click, typing, ding, sub_impact)
into public/sfx/ so Remotion scenes have ready-to-use sound design out of the box.
"""

import math
import os
import wave
import numpy as np

SAMPLE_RATE = 48000
SFX_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "sfx")


def save_wav(filename: str, samples: np.ndarray):
    os.makedirs(SFX_DIR, exist_ok=True)
    filepath = os.path.join(SFX_DIR, filename)
    # Normalize & convert to 16-bit stereo PCM
    max_val = np.max(np.abs(samples))
    if max_val > 0:
        samples = samples / max_val * 0.85
    pcm = (samples * 32767).astype(np.int16)
    stereo = np.column_stack((pcm, pcm)).flatten()
    with wave.open(filepath, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(stereo.tobytes())
    print(f"[SFX] Created: {filepath}")


def make_pop():
    duration = 0.14
    t = np.linspace(0, duration, int(SAMPLE_RATE * duration), endpoint=False)
    # Frequency sweep from 160Hz up to 520Hz with fast exponential decay
    freq = 160 + 360 * (t / duration) ** 0.6
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    env = np.exp(-t * 28) * np.sin(np.pi * t / duration) ** 0.3
    signal = np.sin(phase) * env
    save_wav("pop.wav", signal)


def make_whoosh():
    duration = 0.38
    n = int(SAMPLE_RATE * duration)
    t = np.linspace(0, duration, n, endpoint=False)
    rng = np.random.default_rng(42)
    noise = rng.standard_normal(n)
    # Moving bandpass / lowpass approximation combined with tonal air sweep
    env = np.sin(np.pi * (t / duration) ** 1.3) ** 2.2
    sweep_freq = 120 + 480 * np.sin(np.pi * t / duration)
    phase = 2 * np.pi * np.cumsum(sweep_freq) / SAMPLE_RATE
    tonal = np.sin(phase) * 0.45
    # Smooth noise with moving window
    kernel = np.hanning(45)
    kernel /= kernel.sum()
    filtered_noise = np.convolve(noise, kernel, mode="same")
    signal = (filtered_noise * 0.65 + tonal) * env
    save_wav("whoosh.wav", signal)


def make_click():
    duration = 0.045
    t = np.linspace(0, duration, int(SAMPLE_RATE * duration), endpoint=False)
    env = np.exp(-t * 140)
    signal = (np.sin(2 * np.pi * 1800 * t) + 0.5 * np.sin(2 * np.pi * 3400 * t)) * env
    save_wav("click.wav", signal)


def make_typing():
    duration = 0.035
    t = np.linspace(0, duration, int(SAMPLE_RATE * duration), endpoint=False)
    rng = np.random.default_rng(7)
    env = np.exp(-t * 170)
    signal = (rng.standard_normal(len(t)) * 0.4 + np.sin(2 * np.pi * 1100 * t) * 0.6) * env
    save_wav("typing.wav", signal)


def make_ding():
    duration = 0.85
    t = np.linspace(0, duration, int(SAMPLE_RATE * duration), endpoint=False)
    env = np.exp(-t * 5.5)
    signal = (
        np.sin(2 * np.pi * 1046.5 * t)
        + 0.4 * np.sin(2 * np.pi * 2093.0 * t) * np.exp(-t * 10)
        + 0.15 * np.sin(2 * np.pi * 3139.5 * t) * np.exp(-t * 16)
    ) * env
    save_wav("ding.wav", signal)


def make_sub_impact():
    duration = 0.65
    t = np.linspace(0, duration, int(SAMPLE_RATE * duration), endpoint=False)
    freq = 45 + 95 * np.exp(-t * 14)
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    env = np.exp(-t * 5.0)
    signal = np.tanh(np.sin(phase) * 1.5) * env
    save_wav("sub_impact.wav", signal)


if __name__ == "__main__":
    make_pop()
    make_whoosh()
    make_click()
    make_typing()
    make_ding()
    make_sub_impact()
    print("[SFX] All studio sound effects generated successfully!")

