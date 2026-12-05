# 📘 الدليل الشامل لمستودع Remotion الرسمي (`remotion-dev/remotion`) ومهاراته الذكية

تم تنزيل المستودع الرسمي لـ Remotion في المسار:
`C:\Users\salama\.gemini\antigravity\scratch\remotion`
وتم استخراج وتثبيت **الـ 13 مهارة ذكاء اصطناعي رسمية (Official Remotion Agent Skills)** وربطها مباشرة بنظام Antigravity العام وباستوديو المونتاج الخاص بك!

---

## 🧠 1. ما هو Remotion وكيف يعمل برمجياً؟

**Remotion** هو إطار عمل (Framework) مفتوح المصدر يتيح لك **صناعة ومونتاج الفيديوهات الحقيقية (`MP4 / WebM / ProRes`) باستخدام React وTypeScript وCSS وSVG وCanvas وThree.js** بدلاً من برامج المونتاج اليدوية التقليدية.

### الفكرة الأساسية (الـ Core Concept):
في Remotion، **الفيديو هو مجرد دالة رياضية في رقم الإطار الزمني (Frame Number)**:
1. **`<Composition />`**: يحدد أبعاد الفيديو (`width`, `height`)، سرعة الإطارات (`fps` مثلاً 60 إطار/ثانية)، والمدة الإجمالية (`durationInFrames`).
2. **`useCurrentFrame()`**: يعطيك رقم الإطار الحالي (مثلاً الإطار رقم `0`، `1`، `2`... حتى `540`).
3. **`useVideoConfig()`**: يعطيك إعدادات الفيديو (`width`, `height`, `fps`, `durationInFrames`).
4. **`spring()` & `interpolate()`**: دوال فيزيائية ورياضية تحول رقم الإطار إلى حركة ناعمة (تغيير الحجم، الموقع، الدوران، الشفافية، أو الألوان).
5. **`<Sequence from={...} durationInFrames={...}>`**: يحدد متى يظهر أي مشهد أو نص أو مؤثر صوتي على التايم لاين بالمللي ثانية!
6. **عملية الرندر (`Remotion Renderer + Compositor`)**: يقوم Remotion بفتح متصفح خفي (`Chrome Headless Shell`)، يلتقط كل إطار بدقة مثالية بالتوازي (Multi-threading)، ثم يدمج الإطارات مع الصوت عبر `FFmpeg / Rust Compositor` لإخراج فيديو `MP4` فائق الجودة.

---

## 📦 2. شرح بنية مستودع `remotion-dev/remotion` (مجلد `packages/`)

يتكون المستودع الرسمي الذي قمنا بتنزيله في [remotion](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion) من عشرات الحزم والقوالب الجاهزة مقسمة كالتالي:

### أ. الحزم الأساسية للمونتاج والأنميشن:
| الحزمة داخل `packages/` | وظيفتها في المونتاج |
| :--- | :--- |
| **`core` (`remotion`)** | النواة الأساسية (`useCurrentFrame`, `spring`, `interpolate`, `Sequence`, `Audio`, `OffthreadVideo`). |
| **`cli` & `renderer`** | أدوات سطر الأوامر (`remotion studio`, `remotion render`) ومحرك الرندر السريع. |
| **`captions` (`@remotion/captions`)** | نظام الكابشن الاحترافي وتقسيم الكلمات على صفحات متزامنة مع الصوت (TikTok-style). |
| **`transitions` (`@remotion/transitions`)** | الانتقالات البصرية الجاهزة بين المشاهد (`slide`, `fade`, `wipe`, `flip`, `clockWipe`). |
| **`motion-blur` (`@remotion/motion-blur`)** | إضافة تمويه الحركة السينمائي الطبيعي (`<CameraMotionBlur />`, `<Trail />`). |
| **`shapes` & `svg-3d-engine` & `three`** | رسم الأشكال الهندسية، العناصر ثلاثية الأبعاد (`Three.js`)، والـ Vectors المتحركة. |
| **`sfx` & `light-leaks` & `animated-emoji`** | مؤثرات صوتية مدمجة، تسريبات ضوئية سينمائية، وإيموجي متحركة جاهزة. |
| **`lottie` & `rive` & `skia`** | تشغيل ملفات أنميشن `After Effects (Lottie)` و`Rive` والرسم فائق السرعة عبر محرك `Skia`. |
| **`install-whisper-cpp` & `openai-whisper`** | ربط محرك التفريغ الصوتي `Whisper` لاستخراج الكابشن بالتوقيت الزمني. |
| **`video-matting`** | عزل خلفية الفيديو ومعالجة الشفافية. |

### ب. القوالب الرسمية الجاهزة (`packages/template-*`):
يحتوي المستودع على قوالب رسمية كاملة يمكنك الاستفادة من أفكارها ومكوناتها فوراً:
- **[template-tiktok](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-tiktok)**: قالب فيديوهات الريلز والتيك توك مع الكابشن التلقائي.
- **[template-code-hike](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-code-hike)**: قالب شرح الأكواد البرمجية والانتقال السلس بين الأسطر.
- **[template-prompt-to-motion-graphics](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-prompt-to-motion-graphics)**: قالب تحويل الأوامر النصية إلى موشن جرافيك.
- **[template-prompt-to-video](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-prompt-to-video)**: قالب صناعة القصص والفيديوهات الكاملة بالذكاء الاصطناعي.
- **[template-audiogram](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-audiogram)**: قالب الموجات الصوتية والبودكاست والفويس أوفر.
- **[template-overlay](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/template-overlay)**: قالب العناصر الشفافة (Lower Thirds & Overlays) للفيديوهات.

---

## 🤖 3. الـ 13 مهارة رسمية للذكاء الاصطناعي (`Remotion Agent Skills`) التي تم تثبيتها لك

داخل المستودع الرسمي توجد حزمة خاصة اسمها [`packages/skills`](file:///C:/Users/salama/.gemini/antigravity/scratch/remotion/packages/skills/README.md) صممها فريق Remotion خصيصاً لتعليم وكلاء الذكاء الاصطناعي أفضل الممارسات البرمجية والفنية. **قمنا بنسخ وتثبيت الـ 13 مهارة بالكامل داخل Antigravity:**

1. **[`remotion-best-practices`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-best-practices/SKILL.md)**: الموجه الرئيسي لجميع مهارات Remotion.
2. **[`remotion-markup`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-markup/SKILL.md)**: القواعد الذهبية لكتابة الأنميشن، الترانزيشن، تظليل النصوص، الفويس أوفر، ومزامنة الصوت والصورة.
3. **[`remotion-captions`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-captions/SKILL.md)**: أفضل ممارسات بناء الكابشن والترجمات كلمة بكلمة.
4. **[`remotion-render`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-render/SKILL.md)**: إعدادات الرندر الاحترافي، الفيديوهات الشفافة، وأعلى جودة إخراج.
5. **[`remotion-studio`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-studio/SKILL.md)**: تشغيل واستعراض المعاينة الحية (`Remotion Studio`).
6. **[`remotion-multimedia`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-multimedia/SKILL.md)**: قراءة أبعاد ومدة ملفات الصوت والفيديو تلقائياً وضبط التايم لاين عليها.
7. **[`remotion-maps`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-maps/SKILL.md)**: صناعة أنميشن الخرائط التفاعلية ثلاثية الأبعاد والرحلات الجغرافية (بأسلوب فيديوهات الوثائقيات).
8. **[`remotion-create`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-create/SKILL.md)**: إنشاء مشاهد وتكوينات فيديو جديدة من الصفر.
9. **[`remotion-interactivity`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-interactivity/SKILL.md)**: جعل عناصر الفيديو قابلة للتعديل المباشر من داخل واجهة الاستوديو.
10. **[`remotion-docs`](file:///C:/Users/salama/.gemini/antigravity/scratch/video-montage-studio/.agents/skills/remotion-docs/SKILL.md)**: البحث اللحظي في توثيق Remotion الرسمي.
11. **`remotion-saas` / `remotion-upgrade` / `remotion-license`**: مهارات إدارة التحديثات وتطبيقات الفيديو السحابية.

