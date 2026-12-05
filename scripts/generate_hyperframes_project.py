#!/usr/bin/env python3
"""
توليد ملفات مشروع HyperFrames Studio (index.html + compositions/graphics.html + compositions/captions.html)
بناءً على الهوية البصرية للمهندس محمد سلامة (#6E1629 العنابي الملكي + #F2EBE0 الكريمي الدافئ)
مع التايم لاين الكامل للزوم (Zoom In/Out)، الانتقالات (Transitions)، البطاقات البصرية، المؤثرات الصوتية (SFX)، والكابشن كلمة بكلمة.
"""

import json
import os

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAPTIONS_JSON = os.path.join(ROOT_DIR, "public", "captions.json")
COMP_DIR = os.path.join(ROOT_DIR, "compositions")
os.makedirs(COMP_DIR, exist_ok=True)


def generate_index_html():
    sfx_events = [
        ("sfx-impact-1", 0.05, 1.2, "assets/sfx/sub_impact.wav", 0.42),
        ("sfx-whoosh-1", 0.15, 0.6, "assets/sfx/whoosh.wav", 0.35),
        ("sfx-pop-1", 1.40, 0.4, "assets/sfx/pop.wav", 0.32),
        ("sfx-whoosh-2", 3.32, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-pop-2", 3.55, 0.4, "assets/sfx/pop.wav", 0.35),
        ("sfx-click-1", 7.10, 0.4, "assets/sfx/click.wav", 0.34),
        ("sfx-ding-1", 9.40, 0.8, "assets/sfx/ding.wav", 0.32),
        ("sfx-whoosh-3", 10.50, 0.6, "assets/sfx/whoosh.wav", 0.34),
        ("sfx-whoosh-4", 14.84, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-pop-web", 18.38, 0.4, "assets/sfx/pop.wav", 0.38),
        ("sfx-pop-mob", 19.42, 0.4, "assets/sfx/pop.wav", 0.38),
        ("sfx-click-2", 20.66, 0.4, "assets/sfx/click.wav", 0.35),
        ("sfx-pop-alg", 23.32, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-pop-arch", 23.90, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-pop-os", 24.80, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-pop-net", 25.90, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-ding-2", 26.80, 0.8, "assets/sfx/ding.wav", 0.32),
        ("sfx-impact-2", 28.10, 1.2, "assets/sfx/sub_impact.wav", 0.42),
        ("sfx-whoosh-5", 28.20, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-whoosh-6", 34.32, 0.6, "assets/sfx/whoosh.wav", 0.36),
        ("sfx-pop-git", 35.08, 0.4, "assets/sfx/pop.wav", 0.40),
        ("sfx-pop-cv", 35.76, 0.4, "assets/sfx/pop.wav", 0.40),
        ("sfx-pop-port", 36.72, 0.4, "assets/sfx/pop.wav", 0.40),
        ("sfx-ding-3", 38.50, 0.8, "assets/sfx/ding.wav", 0.34),
        ("sfx-whoosh-7", 40.86, 0.6, "assets/sfx/whoosh.wav", 0.36),
        ("sfx-click-3", 42.60, 0.4, "assets/sfx/click.wav", 0.35),
        ("sfx-pop-build", 43.72, 0.4, "assets/sfx/pop.wav", 0.34),
        ("sfx-whoosh-8", 48.70, 0.6, "assets/sfx/whoosh.wav", 0.36),
        ("sfx-pop-team", 49.64, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-pop-req", 50.48, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-pop-plan", 51.52, 0.4, "assets/sfx/pop.wav", 0.36),
        ("sfx-ding-4", 53.08, 0.8, "assets/sfx/ding.wav", 0.34),
        ("sfx-whoosh-9", 54.26, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-pop-courses", 57.10, 0.4, "assets/sfx/pop.wav", 0.35),
        ("sfx-impact-3", 61.92, 1.2, "assets/sfx/sub_impact.wav", 0.42),
        ("sfx-whoosh-10", 62.05, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-ding-5", 66.20, 0.8, "assets/sfx/ding.wav", 0.34),
        ("sfx-whoosh-11", 68.16, 0.6, "assets/sfx/whoosh.wav", 0.36),
        ("sfx-pop-bal", 70.40, 0.4, "assets/sfx/pop.wav", 0.34),
        ("sfx-whoosh-12", 74.10, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-pop-f1", 76.40, 0.4, "assets/sfx/pop.wav", 0.35),
        ("sfx-pop-f2", 77.20, 0.4, "assets/sfx/pop.wav", 0.35),
        ("sfx-ding-6", 79.90, 0.8, "assets/sfx/ding.wav", 0.38),
        ("sfx-impact-4", 83.04, 1.2, "assets/sfx/sub_impact.wav", 0.40),
        ("sfx-whoosh-13", 83.15, 0.6, "assets/sfx/whoosh.wav", 0.38),
        ("sfx-pop-cta", 85.10, 0.4, "assets/sfx/pop.wav", 0.38),
        ("sfx-ding-end", 90.40, 0.9, "assets/sfx/ding.wav", 0.40),
    ]

    audio_tags = "\n".join(
        [
            f'      <audio id="{aid}" class="clip" src="{src}" data-start="{st}" data-duration="{dur}" data-track-index="{5 if ("whoosh" in src or "pop" in src or "click" in src) else 4}" data-volume="{vol}"></audio>'
            for aid, st, dur, src, vol in sfx_events
        ]
    )

    html = f"""<!doctype html>
<html
  lang="ar"
  dir="rtl"
  data-composition-variables='[
    {{"id":"speakerName","type":"string","label":"اسم المتحدث","default":"مهندس محمد سلامة"}},
    {{"id":"episodeTitle","type":"string","label":"هاشتاج الفيديو","default":"الكلية_ولا_سوق_العمل"}},
    {{"id":"brandBurgundy","type":"color","label":"اللون العنابي الأساسي","default":"#6E1629"}},
    {{"id":"brandCream","type":"color","label":"اللون الكريمي الأساسي","default":"#F2EBE0"}}
  ]'
>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>الكلية vs سوق العمل البرمجي - مهندس محمد سلامة</title>
    <script src="assets/gsap.min.js"></script>
    <style>
      :root {{
        --brand-burgundy: #6E1629;
        --brand-burgundy-dark: #3D0A15;
        --brand-burgundy-deep: #1D0409;
        --brand-cream: #F2EBE0;
        --brand-gold: #E5C158;
      }}
      * {{
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }}
      html,
      body {{
        margin: 0;
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        background-color: var(--brand-burgundy-deep);
        font-family: "Outfit", "Inter", sans-serif;
      }}
      #root {{
        position: relative;
        width: 1080px;
        height: 1920px;
        overflow: hidden;
      }}
      #camera-stage {{
        position: absolute;
        inset: 0;
        width: 1080px;
        height: 1920px;
        overflow: hidden;
        z-index: 1;
      }}
      #a-roll {{
        position: absolute;
        left: 0;
        top: 0;
        width: 1080px;
        height: 1920px;
        object-fit: cover;
        transform-origin: 50% 42%;
      }}
      #cinematic-vignette {{
        position: absolute;
        inset: 0;
        background: linear-gradient(
          180deg,
          rgba(29, 4, 9, 0.78) 0%,
          rgba(110, 22, 41, 0.25) 22%,
          rgba(0, 0, 0, 0) 44%,
          rgba(0, 0, 0, 0.16) 70%,
          rgba(29, 4, 9, 0.88) 92%,
          rgba(29, 4, 9, 0.96) 100%
        );
        pointer-events: none;
        z-index: 2;
      }}
      #flash-transition {{
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 50% 35%, #F2EBE0 0%, #6E1629 65%, transparent 100%);
        opacity: 0;
        mix-blend-mode: screen;
        pointer-events: none;
        z-index: 25;
      }}
      .comp-layer {{
        position: absolute;
        inset: 0;
        width: 1080px;
        height: 1920px;
        pointer-events: none;
      }}
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="91.5"
      data-width="1080"
      data-height="1920"
    >
      <!-- Master Camera Track (Video + Mastered Audio) -->
      <div id="camera-stage" data-layout-allow-overflow>
        <video
          id="a-roll"
          class="clip"
          src="assets/college_vs_market.mp4"
          playsinline
          data-has-audio="true"
          data-start="0"
          data-duration="91.5"
          data-track-index="0"
        ></video>
      </div>

      <!-- Cinematic Vignette & Color Grade Scrim -->
      <div id="cinematic-vignette" data-layout-ignore></div>

      <!-- Optical Flash & Whip Transition Overlay -->
      <div id="flash-transition" data-layout-ignore></div>

      <!-- Graphics & Motion Cards Sub-Composition (Track 1) -->
      <div
        id="graphics"
        class="comp-layer"
        data-composition-id="graphics"
        data-composition-src="compositions/graphics.html"
        data-track-kind="graphics"
        data-start="0"
        data-duration="91.5"
        data-track-index="1"
        data-width="1080"
        data-height="1920"
        style="z-index: 10"
      ></div>

      <!-- Interactive Word-by-Word Captions Sub-Composition (Track 2) -->
      <div
        id="captions"
        class="comp-layer"
        data-composition-id="captions"
        data-composition-src="compositions/captions.html"
        data-track-kind="captions"
        data-start="0"
        data-duration="91.5"
        data-track-index="2"
        data-width="1080"
        data-height="1920"
        style="z-index: 20"
      ></div>

      <!-- Studio Sound Effects Track (Track 4) -->
{audio_tags}
    </div>

    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }});

      // Dynamic Multi-Shot Camera Zoom In / Zoom Out Choreography
      const shots = [
        {{ start: 0.0, end: 3.32, sZoom: 1.0, eZoom: 1.13, flash: true }},
        {{ start: 3.32, end: 7.10, sZoom: 1.19, eZoom: 1.15, flash: true }},
        {{ start: 7.10, end: 14.84, sZoom: 1.03, eZoom: 1.12, flash: false }},
        {{ start: 14.84, end: 20.66, sZoom: 1.18, eZoom: 1.23, flash: true }},
        {{ start: 20.66, end: 28.10, sZoom: 1.05, eZoom: 1.11, flash: true }},
        {{ start: 28.10, end: 34.32, sZoom: 1.16, eZoom: 1.24, flash: true }},
        {{ start: 34.32, end: 40.86, sZoom: 1.06, eZoom: 1.14, flash: true }},
        {{ start: 40.86, end: 43.72, sZoom: 1.22, eZoom: 1.18, flash: true }},
        {{ start: 43.72, end: 48.70, sZoom: 1.05, eZoom: 1.12, flash: false }},
        {{ start: 48.70, end: 54.26, sZoom: 1.16, eZoom: 1.21, flash: true }},
        {{ start: 54.26, end: 61.92, sZoom: 1.04, eZoom: 1.13, flash: true }},
        {{ start: 61.92, end: 68.16, sZoom: 1.18, eZoom: 1.24, flash: true }},
        {{ start: 68.16, end: 74.10, sZoom: 1.07, eZoom: 1.14, flash: true }},
        {{ start: 74.10, end: 83.04, sZoom: 1.15, eZoom: 1.05, flash: true }},
        {{ start: 83.04, end: 91.50, sZoom: 1.12, eZoom: 1.20, flash: true }}
      ];

      shots.forEach((shot) => {{
        const dur = Math.max(0.1, shot.end - shot.start);
        tl.fromTo(
          "#camera-stage",
          {{ scale: shot.sZoom }},
          {{ scale: shot.eZoom, duration: dur, ease: "power1.inOut" }},
          shot.start
        );
        if (shot.flash) {{
          tl.fromTo(
            "#flash-transition",
            {{ opacity: 0.42 }},
            {{ opacity: 0, duration: 0.32, ease: "power2.out" }},
            shot.start
          );
        }}
      }});

      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""
    with open(os.path.join(ROOT_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    print("[HyperFrames] Generated index.html")


def generate_graphics_html():
    html = """<template>
  <style>
    #root {
      position: absolute;
      inset: 0;
      font-family: "Outfit", "Inter", sans-serif;
      color: #F2EBE0;
    }
    .hashtag-wrap {
      position: absolute;
      top: 46px;
      right: 42px;
      display: flex;
      align-items: center;
      direction: rtl;
    }
    .hashtag-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 24px;
      border-radius: 999px;
      background: rgba(29, 4, 9, 0.84);
      border: 2px solid rgba(242, 235, 224, 0.45);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
    }
    .hashtag-symbol {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: #6E1629;
      border: 1.5px solid #E5C158;
      color: #E5C158;
      font-size: 22px;
      font-weight: 900;
      line-height: 1;
    }
    .hashtag-text {
      font-size: 22px;
      font-weight: 900;
      color: #F2EBE0;
      letter-spacing: 0.3px;
    }
    .scene-card-wrap {
      position: absolute;
      top: 118px;
      left: 42px;
      right: 42px;
    }
    .scene-card {
      direction: rtl;
      text-align: right;
      background: linear-gradient(135deg, #6E1629 0%, #22050B 100%);
      border: 2.5px solid #F2EBE0;
      border-radius: 28px;
      padding: 24px 30px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.68);
    }
    .badge-pill {
      display: inline-block;
      background: #E5C158;
      color: #1D0409;
      font-weight: 900;
      font-size: 18px;
      padding: 4px 16px;
      border-radius: 999px;
      margin-bottom: 10px;
    }
    .card-title {
      font-size: 36px;
      font-weight: 900;
      color: #F2EBE0;
      line-height: 1.28;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 14px;
    }
    .grid-3 {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 12px;
      margin-top: 14px;
    }
    .sub-box {
      background: rgba(242, 235, 224, 0.12);
      border: 2px solid rgba(242, 235, 224, 0.38);
      border-radius: 18px;
      padding: 14px 16px;
      text-align: center;
    }
    .sub-box-light {
      background: #F2EBE0;
      color: #1D0409;
      border: 2px solid #E5C158;
      border-radius: 18px;
      padding: 14px 16px;
      text-align: center;
    }
    .sub-title {
      font-size: 22px;
      font-weight: 900;
    }
    .sub-desc {
      font-size: 16px;
      font-weight: 700;
      color: #E5C158;
      margin-top: 4px;
    }
  </style>

  <div id="root" data-composition-id="graphics" data-width="1080" data-height="1920">
    <!-- Persistent Top Professional Hashtag Only -->
    <div id="brand-hashtag" class="clip hashtag-wrap" data-start="0" data-duration="91.5" data-track-index="0">
      <div class="hashtag-badge">
        <span class="hashtag-symbol">#</span>
        <span class="hashtag-text" data-var-text="episodeTitle">الكلية_ولا_سوق_العمل</span>
      </div>
    </div>

    <!-- Card 1: Hook (0.05s - 3.30s) -->
    <div id="card-hook" class="clip scene-card-wrap" data-start="0.05" data-duration="3.25" data-track-index="1">
      <div id="card-hook-inner" class="scene-card">
        <div class="badge-pill">تصحيح مفهوم شائع</div>
        <div class="card-title">هل الكلية فعلاً <span style="color:#E5C158">"ملهاش لازمة"</span>؟</div>
      </div>
    </div>

    <!-- Card 2: College Alone Not Enough (3.32s - 7.08s) -->
    <div id="card-not-enough" class="clip scene-card-wrap" data-start="3.32" data-duration="3.76" data-track-index="1">
      <div id="card-not-enough-inner" class="scene-card" style="border-color:#E5C158">
        <div class="badge-pill">الحقيقة المهمة</div>
        <div class="card-title">الكلية لوحدها عمرها ما هتكون كفاية!</div>
      </div>
    </div>

    <!-- Card 3: Engineering Foundation (7.10s - 14.80s) -->
    <div id="card-foundation" class="clip scene-card-wrap" data-start="7.10" data-duration="7.70" data-track-index="1">
      <div id="card-foundation-inner" class="scene-card">
        <div class="badge-pill">دور الكلية الحقيقي</div>
        <div class="card-title">الكلية بتديك <span style="color:#E5C158">الأساس العلمي</span> عشان تفهم أنت بتعمل إيه</div>
      </div>
    </div>

    <!-- Card 4: Web & Mobile Tracks (14.84s - 20.62s) -->
    <div id="card-tracks" class="clip scene-card-wrap" data-start="14.84" data-duration="5.78" data-track-index="1">
      <div id="card-tracks-inner" class="scene-card">
        <div class="card-title" style="font-size:28px">الكلية مش كورس تخرّج مباشر لمسمى وظيفي:</div>
        <div class="grid-2" dir="ltr">
          <div class="sub-box">
            <div class="sub-title">Web Developer</div>
            <div class="sub-desc">Self-Study Track</div>
          </div>
          <div class="sub-box">
            <div class="sub-title">Mobile App Dev</div>
            <div class="sub-desc">Self-Study Track</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Card 5: CS Core Pillars (20.66s - 28.06s) -->
    <div id="card-cs-core" class="clip scene-card-wrap" data-start="20.66" data-duration="7.40" data-track-index="1">
      <div id="card-cs-core-inner" class="scene-card">
        <div class="card-title" style="font-size:28px">أساسيات علوم الحاسب في الكلية (CS Core):</div>
        <div class="grid-2" dir="ltr">
          <div class="sub-box">
            <div class="sub-title">Algorithms</div>
            <div class="sub-desc">Problem Solving</div>
          </div>
          <div class="sub-box">
            <div class="sub-title">Architecture</div>
            <div class="sub-desc">CPU & Hardware</div>
          </div>
          <div class="sub-box">
            <div class="sub-title">Operating Systems</div>
            <div class="sub-desc">Processes & Memory</div>
          </div>
          <div class="sub-box">
            <div class="sub-title">Networks</div>
            <div class="sub-desc">Protocols & Layers</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Card 6: Job Market Requirements (28.10s - 40.82s) -->
    <div id="card-market" class="clip scene-card-wrap" data-start="28.10" data-duration="12.72" data-track-index="1">
      <div id="card-market-inner" class="scene-card">
        <div class="badge-pill">متطلبات سوق العمل</div>
        <div class="card-title" style="font-size:30px">أكتر حاجة بتفرق في التوظيف والشركات:</div>
        <div class="grid-3" dir="ltr">
          <div class="sub-box-light">
            <div class="sub-title">GitHub</div>
            <div style="font-size:16px;font-weight:800;color:#6E1629">مشاريعك</div>
          </div>
          <div class="sub-box-light">
            <div class="sub-title">Strong CV</div>
            <div style="font-size:16px;font-weight:800;color:#6E1629">سيرتك الذاتية</div>
          </div>
          <div class="sub-box-light">
            <div class="sub-title">Portfolio</div>
            <div style="font-size:16px;font-weight:800;color:#6E1629">سابقة أعمالك</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Card 7: Grades vs Real Building (40.86s - 48.66s) -->
    <div id="card-grades" class="clip scene-card-wrap" data-start="40.86" data-duration="7.80" data-track-index="1">
      <div id="card-grades-inner" class="scene-card">
        <div style="font-size:24px;color:rgba(242,235,224,0.7);text-decoration:line-through;margin-bottom:8px">
          جبت كام في مادة الـ Algorithms؟
        </div>
        <div class="card-title" style="font-size:32px">
          السؤال الحقيقي: هتقدر تقدّم إيه للشركة وتبني إيه؟
        </div>
      </div>
    </div>

    <!-- Card 8: Software Engineering Team Skills (48.70s - 54.22s) -->
    <div id="card-team" class="clip scene-card-wrap" data-start="48.70" data-duration="5.52" data-track-index="1">
      <div id="card-team-inner" class="scene-card">
        <div class="card-title" style="font-size:28px;color:#E5C158">مهارات المهندس داخل الشركة:</div>
        <div class="grid-2">
          <div class="sub-box"><div class="sub-title">العمل مع الـ Team</div></div>
          <div class="sub-box"><div class="sub-title">فهم الـ Requirement</div></div>
          <div class="sub-box"><div class="sub-title">عمل Plan صح</div></div>
          <div class="sub-box"><div class="sub-title">إدارة المشروع صح</div></div>
        </div>
      </div>
    </div>

    <!-- Card 9: Golden Advice (54.26s - 68.12s) -->
    <div id="card-advice" class="clip scene-card-wrap" data-start="54.26" data-duration="13.86" data-track-index="1">
      <div id="card-advice-inner" class="scene-card" style="border-color:#E5C158">
        <div class="badge-pill">نصيحة ذهبية لكل طالب</div>
        <div class="card-title">متستناش الكلية تخلص.. ابدأ اتعلم وطوّر نفسك من دلوقتي جنب دراستك!</div>
      </div>
    </div>

    <!-- Card 10: The Winning Formula (68.16s - 83.00s) -->
    <div id="card-formula" class="clip scene-card-wrap" data-start="68.16" data-duration="14.84" data-track-index="1">
      <div id="card-formula-inner" class="scene-card">
        <div class="badge-pill">معادلة النجاح البرمجي</div>
        <div class="grid-3">
          <div class="sub-box">
            <div class="sub-title">أساس الكلية</div>
            <div class="sub-desc">CS Foundation</div>
          </div>
          <div class="sub-box">
            <div class="sub-title">+ مشاريعك</div>
            <div class="sub-desc">Real Projects</div>
          </div>
          <div class="sub-box-light">
            <div class="sub-title">= مهارة قوية</div>
            <div style="font-size:15px;font-weight:800;color:#6E1629">Job-Ready</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Card 11: Call to Action Comment (83.04s - 91.45s) -->
    <div id="card-cta" class="clip scene-card-wrap" data-start="83.04" data-duration="8.41" data-track-index="1">
      <div id="card-cta-inner" class="scene-card" style="border-color:#F2EBE0">
        <div class="badge-pill">شاركنا رأيك في الكومنتات</div>
        <div class="card-title" style="font-size:32px">
          إيه أكتر حاجة الكلية مش بتقدمها ومحتاجينها جداً في سوق العمل؟
        </div>
      </div>
    </div>
  </div>

  <script>
    const tl = gsap.timeline({ paused: true });
    const cards = [
      ["#card-hook-inner", 0.05, 3.25],
      ["#card-not-enough-inner", 3.32, 3.76],
      ["#card-foundation-inner", 7.10, 7.70],
      ["#card-tracks-inner", 14.84, 5.78],
      ["#card-cs-core-inner", 20.66, 7.40],
      ["#card-market-inner", 28.10, 12.72],
      ["#card-grades-inner", 40.86, 7.80],
      ["#card-team-inner", 48.70, 5.52],
      ["#card-advice-inner", 54.26, 13.86],
      ["#card-formula-inner", 68.16, 14.84],
      ["#card-cta-inner", 83.04, 8.41]
    ];

    cards.forEach(([sel, start, dur]) => {
      tl.fromTo(
        sel,
        { opacity: 0, y: -35, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: "back.out(1.6)" },
        start
      );
      tl.to(
        sel,
        { opacity: 0, y: -20, scale: 0.95, duration: 0.22, ease: "power2.in" },
        start + dur - 0.24
      );
    });

    window.__timelines = window.__timelines || {};
    window.__timelines["graphics"] = tl;
  </script>
</template>
"""
    with open(os.path.join(COMP_DIR, "graphics.html"), "w", encoding="utf-8") as f:
        f.write(html)
    print("[HyperFrames] Generated compositions/graphics.html")


def generate_captions_html():
    with open(CAPTIONS_JSON, "r", encoding="utf-8") as f:
        words = json.load(f)

    # Group words into pages of 5 words
    pages = []
    words_per_page = 5
    for i in range(0, len(words), words_per_page):
        chunk = words[i : i + words_per_page]
        start_sec = round(max(0.05, chunk[0]["startMs"] / 1000.0), 3)
        end_sec = round(min(91.45, chunk[-1]["endMs"] / 1000.0 + 0.08), 3)
        dur_sec = round(max(0.2, end_sec - start_sec), 3)
        pages.append((i // words_per_page, start_sec, end_sec, dur_sec, chunk))

    clip_divs = []
    gsap_lines = []

    for page_idx, start_sec, end_sec, dur_sec, chunk in pages:
        gid = f"cap-group-{page_idx}"
        inner_id = f"cap-inner-{page_idx}"
        word_spans = []
        for w_idx, w in enumerate(chunk):
            wid = f"cap-w-{page_idx}-{w_idx}"
            w_start = round(w["startMs"] / 1000.0, 3)
            w_end = round(w["endMs"] / 1000.0, 3)
            w_dur = round(max(0.08, w_end - w_start), 3)
            word_spans.append(f'<span id="{wid}" class="cap-word">{w["text"]}</span>')
            gsap_lines.append(
                f'    tl.fromTo("#{wid}", {{ backgroundColor: "transparent", color: "#F2EBE0", scale: 1 }}, {{ backgroundColor: "#F2EBE0", color: "#1D0409", scale: 1.12, duration: 0.08, ease: "power2.out" }}, {w_start});'
            )
            gsap_lines.append(
                f'    tl.to("#{wid}", {{ backgroundColor: "transparent", color: "#F2EBE0", scale: 1, duration: 0.08 }}, {round(w_start + w_dur, 3)});'
            )

        words_html = "\n          ".join(word_spans)
        clip_divs.append(
            f"""    <div id="{gid}" class="clip cap-group-wrap" data-start="{start_sec}" data-duration="{dur_sec}" data-track-index="0" data-layout-allow-caption-zone>
      <div id="{inner_id}" class="cap-box">
          {words_html}
      </div>
    </div>"""
        )
        gsap_lines.append(
            f'    tl.fromTo("#{inner_id}", {{ opacity: 0, y: 24, scale: 0.94 }}, {{ opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "power2.out" }}, {start_sec});'
        )

    clips_block = "\n".join(clip_divs)
    gsap_block = "\n".join(gsap_lines)

    html = f"""<template>
  <style>
    #root {{
      position: absolute;
      inset: 0;
      font-family: "Outfit", "Inter", sans-serif;
      overflow: visible;
    }}
    .cap-group-wrap {{
      position: absolute;
      left: 36px;
      right: 36px;
      bottom: 145px;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: visible;
    }}
    .cap-box {{
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 12px;
      background: rgba(29, 4, 9, 0.9);
      padding: 20px 30px;
      border-radius: 28px;
      border: 2.5px solid rgba(242, 235, 224, 0.38);
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.7);
      max-width: 980px;
      direction: rtl;
    }}
    .cap-word {{
      display: inline-block;
      font-size: 44px;
      font-weight: 900;
      color: #F2EBE0;
      padding: 4px 14px;
      border-radius: 14px;
      text-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
    }}
  </style>

  <div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
{clips_block}
  </div>

  <script>
    const tl = gsap.timeline({{ paused: true }});
{gsap_block}
    window.__timelines = window.__timelines || {{}};
    window.__timelines["captions"] = tl;
  </script>
</template>
"""
    with open(os.path.join(COMP_DIR, "captions.html"), "w", encoding="utf-8") as f:
        f.write(html)
    print(f"[HyperFrames] Generated compositions/captions.html ({len(pages)} caption clips)")


if __name__ == "__main__":
    generate_index_html()
    generate_graphics_html()
    generate_captions_html()
