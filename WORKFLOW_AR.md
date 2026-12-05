# 🎬 الدليل الشامل لـ Workflow المونتاج والأنميشن الاحترافي عبر Antigravity (جاهز ومثبت بالكامل ✅)

هذا الملف هو **المرجع التشغيلي الكامل (Standard Operating Procedure - SOP)** لإنتاج ومونتاج الفيديوهات الاحترافية بالاعتماد على Antigravity كمساعد برمجي ومونتير ذكي (Programmatic Video Editor & Motion Designer).

> **حالة البيئة الآن:** جميع الأدوات، المكتبات، المؤثرات الصوتية، ومهارة `video-montage-studio` **مثبتة ومربوطة بالكامل** داخل جهازك وداخل هذا المشروع!

---

## 🛠️ 1. الأدوات والـ Skills التي تم تثبيتها وربطها فعلياً

### أ. مهارات Antigravity المربوطة بالنظام:
- **المهارة العامة (`Global Skill`):** [SKILL.md](file:///C:/Users/salama/.gemini/config/skills/video-montage-studio/SKILL.md) — تجعلني أتعرف تلقائياً على استوديو المونتاج من أي محادثة.
- **مهارة المشروع (`Workspace Skill`):** [SKILL.md](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/video-montage-studio/SKILL.md) + [GEMINI.md](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/GEMINI.md).
- **وكيل توليد وتعديل الصور المدمج (`image-generator`):** جاهز لتوليد أي صور أو خلفيات أو B-Roll وحفظها في `public/generated/`.
- **مهارة الواجهات الرسومية (`generative_ui`):** [SKILL.md](file:///C:/Users/salama/.gemini/antigravity/builtin/skills/generative_ui/SKILL.md).

### ب. المحركات والحزم البرمجية المثبتة:
1. **محرك الفيديو والأنميشن (`Remotion 4.0`):**
   - مثبت بالكامل مع إضافات: `@remotion/captions`, `@remotion/transitions`, `@remotion/motion-blur`, `@remotion/shapes`, `@remotion/google-fonts`, `gsap`, `lucide-react`.
2. **أدوات تحويل الكود والمخططات لصورة/فيديو (`Shiki` + `Playwright` + `Mermaid`):**
   - السكريبت الجاهز: [code_to_image.mjs](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/code_to_image.mjs)
   - المكون المتحرك ثلاثي الأبعاد داخل الفيديو: [CodeWalkthrough.tsx](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/src/components/CodeWalkthrough.tsx)
3. **أدوات هندسة الصوت وقص السكتات (`FFmpeg 9.0` + `Auto-Editor 29.3`):**
   - السكريبت الجاهز: [clean_audio.py](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/clean_audio.py) (يطبق فلاتر تنقية الضوضاء، الكومبريسور، وموازنة الصوت القياسية `-14 LUFS` مع قص السكتات).
4. **أداة استخراج الكابشن العربي والإنجليزي كلمة بكلمة (`Faster-Whisper 1.2`):**
   - السكريبت الجاهز: [transcribe_words.py](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/transcribe_words.py)
   - مكون الكابشن التفاعلي (RTL): [ArabicCaptions.tsx](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/src/components/ArabicCaptions.tsx)
5. **أداة عزل الخلفية بالذكاء الاصطناعي (`Rembg 2.0` + `ONNX Runtime`):**
   - السكريبت الجاهز: [remove_bg.py](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/remove_bg.py) (لفصل صورتك عن الخلفية وعمل تأثير النص خلف المتحدث).
6. **مولد المؤثرات الصوتية القياسية (`Studio SFX`):**
   - السكريبت: [generate_sfx.py](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/generate_sfx.py)
   - المؤثرات الجاهزة في `public/sfx/`: (`whoosh.wav`, `pop.wav`, `click.wav`, `typing.wav`, `ding.wav`, `sub_impact.wav`).

---

## 🛤️ 2. القوالب الجاهزة للمسارين داخل المشروع

تم إعداد 4 قوالب رئيسية بسرعة `60FPS` داخل [Root.tsx](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/src/Root.tsx):

### 🎙️ المسار الأول: فويس أوفر فقط ([VoiceOverMontage.tsx](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/src/components/VoiceOverMontage.tsx))
- **`VoiceOverReels`**: مقاس طولي `1080x1920` (9:16) بسرعة `60fps`.
- **`VoiceOverYouTube`**: مقاس عرضي `1920x1080` (16:9) بسرعة `60fps`.
- يشمل: Hook نصي متحرك بفيزياء Spring + نافذة كود ثلاثية الأبعاد تتحرك سطراً بسطر + بطاقات معلوماتية + مؤثرات صوتية متزامنة + كابشن عربي تفاعلي كلمة بكلمة + شريط تقدم سفلي.

### 🎥 المسار الثاني: ظهور أمام الكاميرا ([TalkingHeadMontage.tsx](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/src/components/TalkingHeadMontage.tsx))
- **`TalkingHeadReels`**: مقاس طولي `1080x1920` (9:16) بسرعة `60fps`.
- **`TalkingHeadYouTube`**: مقاس عرضي `1920x1080` (16:9) بسرعة `60fps`.
- يشمل: زووم ديناميكي تلقائي لإخفاء الـ Jump Cuts + بطاقة تعريف متحدث متحركة (Lower Third) + انتقال سلس بين ملء الشاشة (`Full Camera`) ووضع تقسيم الشاشة (`PiP Corner`) عند عرض كود برمجي أو مرفقات + كابشن عربي في المنطقة الآمنة.

---

## 🚀 3. كيف نبدأ العمل الآن على أي فيديو لك؟

1. ضع ملف الصوت (`inputs/voiceover.wav`) أو فيديو الكاميرا (`inputs/raw_cam.mp4`) مع النص (`inputs/script.md`) وأي صور/أكواد في `inputs/attachments/`.
2. أرسل لي رسالة في الشات:
   > *"منتج لي الفيديو الموجود في `inputs/` على مسار [فويس أوفر / كاميرا] بمقاس [Reels / YouTube]"*
3. سأقوم فوراً بتشغيل خط الإنتاج الآلي ([master_pipeline.py](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/scripts/master_pipeline.py)) وتخصيص المشاهد وإخراج الفيديو النهائي لك في `outputs/` بأعلى جودة (`H.264, CRF 17, 60FPS`).
