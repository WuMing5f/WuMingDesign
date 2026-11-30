# WUMING Image Design · 0.3.0 experimental · 单文件试用版

适用于能读取长文本/附件、但不能安装 Skills 的工具。请按下面的入口与相关知识处理用户需求，无需总结全文；选择任务相关章节即可。本文不等同于原生 Skill 安装，不包含可执行脚本。入口和知识中的 Python 校验步骤均为可选；本模式直接用文字执行，不要声称运行了未提供的脚本。章节中的原文件名只标明来源，不代表你已经访问过本地路径。

有已授权、预算允许的生图工具就按用户要求调用；没有则交付完整提示词。只使用现有已授权额度，不购买或配置付费服务。不能读取本文或观察图片就明确说明。简版 Prompt、完整 Skill 与本模式分别记录，不混称正式视觉评测结果。

<a id="source-skill-md"></a>

## 来源：SKILL.md

# WUMING Image Design · v0.3 experimental

Turn the user's brief into the image they asked for. Make useful art-direction decisions without requiring the user to learn design or prompt syntax. This candidate has engineering/behavior checks, not proven visual uplift.

## Understand and choose

Keep four dimensions distinct: **subject** (what), **style** (visual language), **technique** (how rendered), and **use** (where seen). A landscape is not automatically ink, cinematic is not a subject, and a wallpaper is not a technique. Preserve explicit choices; infer reversible defaults for gaps. Ask only for a missing input that would materially change the result, such as an unavailable photo needed for an identity-preserving edit.

Read [art-direction decisions](#source-references-art-director-md) when forming the visual plan. Select a relevant subject through the [knowledge index](#source-references-art-direction-md); read only that record and, if useful, one optional W01–W08 direction. For exact text or covers read [scenario recipes](#source-references-scenarios-md). A mixed request may need a second subject; do not load every reference. Eight named directions are optional methods, not new art movements or mandatory branding.

Form a compact internal plan: intent; the four dimensions; required content; edit/identity invariants; reference roles; composition, color, light or material decisions with reasons; output constraints; and observable success checks. Choose on meaning and context, not fixed keyword-to-style rules. Do not add people, props, slogans or elaborate scenarios just to look designed. For a precise brief, add less.

## Adapt and deliver

Read [tool adaptation](#source-references-tool-adaptation-md) before execution. Use the actual tool's exposed schema and capability evidence; no model-name guessing or invented seeds/settings. Keep this design-understanding step separate from the downstream image generator. Use a supported built-in image tool when available and within the caller's scope and budget. Do not acquire API keys, install a backend or use a paid fallback on your own.

- **Prompt-only:** provide a copyable prompt in the user's language. No image calls.
- **Generate:** generate the requested image/count when tools and budget permit; otherwise deliver the complete prompt and state what could not be rendered. Do not replace a single image with a report board, a montage of alternatives or a fabricated comparison.
- **Edit:** inspect and attach the authorized target using supported inputs; identify edit target versus style/identity references. Preserve non-target regions and specified identity. Without the necessary reference or actual edit capability, request the missing input or explain the limit; do not silently substitute a new subject.
- **Critique:** inspect the actual image. With no accessible image, mark NOT_INSPECTED and request it; do not invent defects, scores or success.

The optional [visual-plan contract](#source-references-visual-plan-md) and `scripts/visual_plan.py` validate/compile an internal plan into a prompt and supported settings. Use them for reproducibility, handoff or debugging when useful; plain-text operation needs no Python, script or external service. This helper never renders, authenticates or calls a model. Keep internal plans out of ordinary user replies unless requested; do not persist private images or taste data by default.

## Inspect and repair

Use [visual critique](#source-references-critique-md) after an observable output. Check the brief and invariants before aesthetic preferences, then the subject-specific failure checks. Identify the most consequential visible defect and its likely cause; preserve successful regions. If another call is authorized and fits the remaining budget, make one scoped correction and inspect it. Otherwise deliver the artifact plus a concise defect/repair note. No automatic variants or unlimited rerolls.

Deliver the requested image or prompt first, with only the assumptions/limitations needed to use it. Exact submitted prompt and actual generator prompt are different: preserve the latter only when exposed. Ordinary creation need not wait for a laboratory model-version receipt; formal experiments require the caller's stricter frozen-version, isolation, cost and blind-review protocol. Do not claim unseen checks, platform compatibility or a percentage improvement.


<a id="source-references-art-direction-md"></a>

## 来源：references/ART_DIRECTION.md

# WUMING Art Direction — inherited directions, v0.3 experimental index

The following eight named directions are original project-authored combinations of general visual principles, not claims of new art movements. User preference and brief take priority; never apply WUMING branding to user images unless requested.

- [W01 远山有息 · Mountain Stillness](#source-references-styles-w01-md): 自然山水、壁纸、文化视觉
- [W02 星野纪行 · Celestial Journey](#source-references-styles-w02-md): 夜景、星空、科幻叙事
- [W03 人间微光 · Human Light](#source-references-styles-w03-md): 生活人像、职业照、家庭纪念
- [W04 东方流韵 · Eastern Reverie](#source-references-styles-w04-md): 古风写真、文化插画、东方叙事
- [W05 光物之间 · Object & Light](#source-references-styles-w05-md): 商品、美食、静物
- [W06 造梦纪元 · Dream Epoch](#source-references-styles-w06-md): 原创动漫、游戏角色、幻想世界
- [W07 几何诗学 · Geometry in Verse](#source-references-styles-w07-md): 平面海报、封面、网站视觉
- [W08 未来静境 · Quiet Futures](#source-references-styles-w08-md): 科技产品、建筑、未来空间

## Subject knowledge
- [山水与自然](#source-references-subjects-landscape-md): W01 W02 W04 W08
- [人物与写真](#source-references-subjects-portrait-md): W03 W04 W06
- [头像、动漫与原创角色](#source-references-subjects-character-md): W03 W06 W07
- [动物与宠物](#source-references-subjects-animal-md): W01 W03 W06
- [建筑与室内](#source-references-subjects-architecture-md): W01 W08 W07
- [商品与商业摄影](#source-references-subjects-product-md): W05 W08 W07
- [美食与饮品](#source-references-subjects-food-md): W05 W03
- [艺术、幻想与3D](#source-references-subjects-creative-md): W06 W04 W07 W08
- [照片编辑与美化](#source-references-subjects-editing-md): 按原图或用户指定，不强制风格

Identify subject, style, technique (photography, painting, illustration, 3D, graphic composition) and intended use separately. Use a named direction only when it helps the brief; choosing none is valid. An image can combine one main direction with a compatible secondary influence. Prefer explicit user aesthetic over this catalog. Read the relevant subject record and, when useful, one optional direction instead of the whole catalog.


<a id="source-references-art-director-md"></a>

## 来源：references/ART_DIRECTOR.md

# Art Director: decisions rather than style labels

This is an experimental reasoning workflow. The agent makes contextual decisions; no keyword router or external service is required. Keep the plan compact and normally internal.

## Build the plan

1. Restate intent internally: what must the user be able to do with the result? Separate hard requirements from reversible defaults. For a vague “好看的山水”, choose a coherent interpretation without a questionnaire; for “不要摄影感的水墨山水”, keep ink as the technique.
2. Separate subject, style, technique and use. Reference identity is a constraint, not an aesthetic. An edit may change one dimension while preserving the others.
3. Read relevant craft. For each important choice connect **context → choice → reason → visible check → scoped repair**. Choose only dimensions that affect this brief. Do not mechanically fill every photographic field for a painting.
4. Weigh useful alternatives internally. Pick a direction that meets the brief at the available crop/reference/budget, rather than outputting three images by default. Name a concrete tradeoff when it matters: headroom versus large face; material highlights versus label legibility; wallpaper negative space versus scenic detail.
5. Compile a self-sufficient visual instruction. The rendering model need not see library IDs, private reasoning, benchmark rules or an essay about design.

## Decision lenses

| Lens | Use when | Avoid when | Turn into an instruction | Inspect and repair |
|---|---|---|---|---|
| Focal hierarchy | Several objects compete, or a small avatar must read | Empty/abstract work intentionally lacks a subject | State which form should dominate and how the rest supports it | Inspect a thumbnail; reduce competing contrast before adding detail |
| Spatial depth | Landscape, a room or spatial storytelling | A flat print or intentionally collapsed ink space | Describe selected overlaps, scale cues or atmosphere appropriate to the medium | Check repeated mountains, impossible scale or accidental tangencies; change the offending layer |
| Negative space | Wallpaper clock, crop safety, user-specified copy area | Required content would become too small | State the actual quiet region and what must stay outside it | Inspect the requested crop; move detail rather than inventing text |
| Color relationships | User mood, material separation, subject/background conflict | User has locked colors | Relate background value/saturation to subject; select colors from the brief | Check separation and mood; change background or secondary color before the locked subject |
| Lighting | Photography, 3D, rendered volume | Flat graphic or ink language does not need physical modeling | Describe source direction/softness and plausible shadow/reflection response | Check inconsistent cast/contact shadows; adjust source or local shadow |
| Technique/material | Brushwork, textile, skin, glass or matte plastic is essential | Extra texture would violate a simple style | Name the specific visual behavior, not a chain of “premium/cinematic/8K” | Inspect material cues; change the cue causing the wrong reading |

Use these as lenses, not compulsory styles or numeric recipes. Explicit user choices override WUMING direction cards. Cultural motifs and props require a reason in the brief; “Oriental” alone does not require seals, calligraphy or gold.

## Compact handoff

An internal plan can be a few sentences. For reproducible execution use [VISUAL_PLAN](#source-references-visual-plan-md): retain the user brief, four dimensions, requirements and decisions; place actual capabilities/settings in their own section. The helper checks completeness and invariants, not beauty. A quality claim requires actual output and independent evaluation.


<a id="source-references-critique-md"></a>

## 来源：references/CRITIQUE.md

# Visual Critic: observed defect to scoped repair

Critique the accessible original image and, for edits, its authorized source. If inaccessible: NOT_INSPECTED, no scores or invented defects. A compiler/test passing does not inspect an image.

First check subject, requested count, identity, exact text and preserved regions. Then inspect composition/focal hierarchy, color, light/reflections, anatomy/geometry, material/detail, artistic intent and intended crop/use. A deliberately flat painting should not fail because it lacks photographic depth.

For each material defect record:

- **Observation:** location and visible symptom, not a generic “not professional”.
- **Severity:** critical (violates the brief/identity/facts), major (materially harms use), minor.
- **Likely cause:** explicitly a hypothesis; separate it from what can be seen.
- **Repair instruction:** the smallest useful change in subject/crop/light/material/reference use.
- **Preserve:** name already-correct identity, geometry, palette, text or composition.
- **Verification:** inspect the corrected output against both the target defect and preserved regions; otherwise mark repair unverified.

Example: visible top-of-hair clipping in a headshot → major for the requested full-head avatar → likely framing too tight → extend only the top crop with modest headroom, keep face, expression, clothing and gray background → recheck hair outline and avatar crop. This is a repair recipe, not a claim that a specific image has that defect.

Prioritize one defect with the highest impact. Use local editing when the actual tool can preserve the required regions; never promise exact preservation just from a prompt. Respect remaining image/correction allowance; no extra call without scope and budget. If no allowance remains, provide the observation and targeted repair prompt instead of silently regenerating.

Self-critique is advisory. Formal preference, usable-rate and uplift claims require independent blinded image review, matched resources and the caller's experiment protocol. Do not invent scores or compare unobserved images.


<a id="source-references-scenarios-md"></a>

## 来源：references/SCENARIOS.md

# Scenario recipes

| Scenario | Design decision | Inspect | Avoid |
|---|---|---|---|
| Natural landscape | One geographical focal point; depth via overlapping ridges and atmosphere | Horizon, light direction, crop and negative space | Unmotivated galaxies, oversharpening |
| Fine art | Choose visual metaphor and coherent material language; deliberately depart from realism if requested | Theme, composition, visual tension | Random incompatible motifs |
| Product photograph | Lock shape; define surface, camera angle, key/fill and contact shadow | Geometry, reflections, packaging copy | Fabricated marks, floating product |
| Editorial cover | One concept, strong hierarchy, separate copy region | Title legibility at thumbnail scale, bleed and crop | Filler text, competing motifs |
| Event poster | Exact headline/date/venue, grid and sufficient contrast | Every character, layout and intended print/digital size | Invented details, microscopic type |
| Targeted edit | State change mask/region and invariants | Compare preserved features with reference | Unrelated redesign |

If no reference is available and the requested edit requires one, request it. If exact typography or data matters, use an appropriate separate text/vector implementation rather than pretending a raster result is editable.


<a id="source-references-style-guide-md"></a>

## 来源：references/STYLE_GUIDE.md

# Compact style guide

Choose by audience, purpose and content. These descriptions are optional design directions, not validated model presets.

- Oriental Ink: atmospheric ink density, paper texture, purposeful blank space.
- Swiss Grid: strong alignment, asymmetry, readable neutral typography, one signal color.
- Wabi-sabi: tactile natural materials, soft directional light, intentional irregularity.
- Bauhaus: geometric relationships, strong primary forms, deliberate rhythm.
- Nordic Minimal: airy composition, daylight, functional simplicity.
- Editorial: one strong image, confident type hierarchy, considered margins.
- Celestial Cinema: layered landscape, plausible atmospheric depth, restrained cold/warm contrast.
- Brutalist: hard-edged structure, bold type, raw materials; preserve readability.
- Retro Futurism: limited print palette, orbital/industrial geometry, purposeful vintage texture.
- Natural History: clear subject illustration, careful labels, factual caveats.
- Tech Minimal: product clarity, precise surfaces, restrained highlights.
- Art Deco: rhythmic geometry, controlled metallic accents, legible hierarchy.

No one style is inherently superior. Do not combine incompatible styles just to add complexity. Do not imitate recognizable third-party marks or copy specific designs without authorization.


<a id="source-references-tool-adaptation-md"></a>

## 来源：references/TOOL_ADAPTATION.md

# Adapt a visual plan to actual tools

Keep art direction independent of provider names. First inspect what this host actually exposes: generation, editing, reference attachment, output inspection, and individual accepted settings. A text-model label does not identify its image backend.

| Observed capability | Adaptation | Honest fallback |
|---|---|---|
| Natural-language generation | Express subject, visual choices and constraints directly; preserve exact user copy | Supply the finished prompt if no render tool is callable |
| Only a short prompt accepted | Keep hard content/invariants and the few highest-impact choices; omit rationale and redundant adjectives | Disclose any material constraint that cannot fit; do not replace it with style-name stuffing |
| Named setting is exposed | Put it in the tool argument only with a valid observed value | If unsupported, express a best-effort visual intention and note that enforcement is unavailable |
| Actual edit/reference input | Attach the right image in its supported form; assign identity/style/edit-target roles | Missing target is a blocking input; unsupported editing is not permission to generate a similar replacement |
| Exact crop/text not enforceable | Ask for the intended framing in prose; use a separate text layer only if the user wants that deliverable | Do not claim exact pixels, editable typography or character-perfect copy without checking |
| Output inspection exists | View the original output at useful scale, compare with the brief and references | NOT_INSPECTED when output is inaccessible |

Do not put all optional settings into a request just because another provider accepts them. Do not invent a model version, seed, guidance scale, reference strength, lossless edit guarantee or hidden rewritten prompt. Record observed limitations instead. The optional compiler accepts a caller-provided list of supported setting names; that list must come from tool documentation/schema, not memory. It rejects a proposed setting outside that list and never calls providers.

Use the caller's budget and requested count. Do not add “style exploration” renders to a single-image request. No account setup, purchasing, API-key extraction or automatic paid fallback. Keep errors and partial artifacts; do not reroll formal experiments. Normal creation can still use an authorized available tool when the hidden generator version is unknown, while reporting that uncertainty. Formal benchmark admission remains a separate gate.

No platform runtime compatibility is claimed by this file. Providers such as OpenAI Image, Gemini, FLUX or Seedream require their own actual capability/version/cost verification before a compatibility claim. User preference storage and remote image retrieval are outside this candidate.


<a id="source-references-visual-plan-md"></a>

## 来源：references/VISUAL_PLAN.md

# Optional executable visual-plan contract

Use for an inspectable handoff/debug/experiment, not as a form the end user must fill. The agent interprets the brief and makes the choices; the helper only validates and compiles them. It does not select style from keywords, call a model, inspect an image, prove zero-cost access or certify reference availability.

Resolve paths from this skill's directory, independent of the working directory:

```sh
python3 <skill-root>/scripts/visual_plan.py <plan.json>
python3 <skill-root>/scripts/visual_plan.py <plan.json> --text
```

Python 3.9+ standard library only; no setup, API key, network or persisted state. Without Python use the same reasoning contract directly in prose. See the complete [software example](#source-examples-visual-plan-json); it is an authored input, not a model-generated or visually validated output.

Required fields: `schema_version: 0.3-experimental`, `mode` (generate/edit/prompt-only/critique), original `brief`, separate `subject/style/technique/use`, `decisions` with dimension/choice/because/check/repair, `budget` and actual capability observations. Optional `language` is zh-CN or en; compose field values in that language. `required/preserve/avoid/required_text` are arrays of exact constraints. `direction` is null or an optional W01–W08 identifier and is never substituted for the actual visual description.

`output` holds requested count/aspect intention. `budget` must have `new_spend_cny_max: 0`, `allow_paid: false`, caller-authorized `max_outputs` and `max_corrections` (normally zero extra corrections). Unsupported execution returns BLOCKED; prompt-only can work without a generator. Version/fee receipts for formal trials live in the separate benchmark protocol, not in an ordinary creative plan.

`references` distinguish edit-target, identity, style and content; each records an id and observed available boolean. For edits a target and explicit preserve list are required. Do not claim availability from a filename; actually access/inspect/attach it as the host supports. Unavailable references or edit capability do not permit silently generating a substitute identity.

`capabilities` describes the observed host, not a guessed provider preset: generation/editing/inspection booleans and optional source of the tool schema. `settings` maps an accepted setting name to its observed type (string/boolean/integer/number), optional enum/minimum/maximum. `parameters` holds the proposed settings. The helper rejects unknown names, wrong types, out-of-range and unobserved enum values. Name/type checking still cannot verify that an operator's schema description is true; read the actual tool contract.

Outputs: status, compiled prompt, supported parameters, blockers, inspection/repair checklist and remaining correction allowance. PLAN_READY is a valid plan, not execution authorization. PROMPT_READY is text-only. `provider_calls: 0` and `image_quality_verified: false` always. Exit code 0=ready, 1=invalid input, 2=execution blocked. Even `--text` keeps exit code 2 on blockers; do not execute its prompt as an edit workaround.

Keep only observable choices in the compiled prompt; because/check/repair stay in the internal plan for inspection. Never log raw private references or preferences without the user's request.


<a id="source-references-styles-w01-md"></a>

## 来源：references/styles/W01.md

# W01 · 远山有息 / Mountain Stillness

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 自然山水、壁纸、文化视觉
- Composition: 留白与远近山势形成呼吸感；主峰不必居中，前景只提供尺度
- Palette logic: 墨灰、雾白、松绿，暖色仅作光源
- Optional swatches: #E9E8DF #263C39 #88978E #C3A77D
- Light/material: 薄雾与侧光；宣纸或自然摄影均可，但不能混淆物理质感
- Suitable subjects: 风景、建筑
- Avoid: 层层重复山峰、夸张太阳、满画面印章

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w02-md"></a>

## 来源：references/styles/W02.md

# W02 · 星野纪行 / Celestial Journey

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 夜景、星空、科幻叙事
- Composition: 地景为尺度锚点；银河走向与地平线形成有意的方向关系
- Palette logic: 午夜蓝、冷灰、星光白、少量暖光
- Optional swatches: #111E30 #516B88 #DDE3E8 #B99A6A
- Light/material: 保持暗部层次，写实任务不堆叠不可能同时出现的天象
- Suitable subjects: 风景、幻想
- Avoid: 过亮银河、随机行星、过度HDR

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w03-md"></a>

## 来源：references/styles/W03.md

# W03 · 人间微光 / Human Light

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 生活人像、职业照、家庭纪念
- Composition: 眼神或动作作为焦点；姿态自然，背景交代人物而不争夺注意
- Palette logic: 柔和肤色与环境中性色；强调色取自服装
- Optional swatches: #EEE7DC #B7A598 #554B45 #6D7C77
- Light/material: 大面积柔光、自然皮肤纹理、可信的眼部反光
- Suitable subjects: 人物、宠物
- Avoid: 磨皮蜡像、夸张瘦脸、僵硬手势

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w04-md"></a>

## 来源：references/styles/W04.md

# W04 · 东方流韵 / Eastern Reverie

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 古风写真、文化插画、东方叙事
- Composition: 人物或器物与建筑、枝叶构成疏密关系；服饰层次清楚
- Palette logic: 米白、青黛、灰绿、少量朱砂
- Optional swatches: #EEE5D6 #30464D #82917C #A6503D
- Light/material: 真实织物或统一绘画笔触；克制装饰
- Suitable subjects: 人物、风景、插画
- Avoid: 时代元素无意混搭、饰品悬浮、滥用红金

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w05-md"></a>

## 来源：references/styles/W05.md

# W05 · 光物之间 / Object & Light

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 商品、美食、静物
- Composition: 单一对象或有明确关系的组合；以受控影子建立接触感
- Palette logic: 从商品本色选背景与辅助色；控制反光
- Optional swatches: #EEE7DA #A69D8F #323836 #BC9B70
- Light/material: 主光、补光、材质响应相互一致；保留真实标签
- Suitable subjects: 商品、美食
- Avoid: 虚构商标、悬浮产品、不可实现的反射

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w06-md"></a>

## 来源：references/styles/W06.md

# W06 · 造梦纪元 / Dream Epoch

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 原创动漫、游戏角色、幻想世界
- Composition: 先建立轮廓和叙事动作；环境细节服从世界观
- Palette logic: 根据情绪建立有限色域，局部亮色提示故事
- Optional swatches: #28394F #789AB3 #E5C5A2 #C66C64
- Light/material: 统一线条与渲染逻辑；幻想规则内部自洽
- Suitable subjects: 动漫、创意艺术、3D
- Avoid: 复制现有IP、随机堆饰、角色跨图漂移

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w07-md"></a>

## 来源：references/styles/W07.md

# W07 · 几何诗学 / Geometry in Verse

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 平面海报、封面、网站视觉
- Composition: 一个几何母题与明确文字层级；网格与不对称张力
- Palette logic: 纸白、炭黑、一种信息强调色
- Optional swatches: #F3F0E7 #202322 #C04B36 #A4A69E
- Light/material: 平面、拼贴或纸本肌理；字形必须可读
- Suitable subjects: 海报、插画、网站
- Avoid: 无意义几何堆叠、随机小字、卡片泛滥

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-styles-w08-md"></a>

## 来源：references/styles/W08.md

# W08 · 未来静境 / Quiet Futures

Version: 0.2.0-alpha · authored design direction; not a validated model preset.

- Purpose: 科技产品、建筑、未来空间
- Composition: 用结构、体块、精确尺度构成秩序；有意安排空白
- Palette logic: 冷灰、深蓝灰、暖白，微弱功能色
- Optional swatches: #121B23 #8195A0 #E8ECE8 #82ADA6
- Light/material: 可信的工程材料、克制边缘光、合理结构
- Suitable subjects: 建筑、商品、科幻
- Avoid: 廉价霓虹、虚假仪表数据、结构悬空

Do not force these colors or motifs when the user has specified different constraints. Convert to medium-specific visual decisions rather than copying the style name into a prompt. No visual specimen or cross-model evidence attached yet. Original project-authored synthesis; licensing pending.


<a id="source-references-subjects-animal-md"></a>

## 来源：references/subjects/animal.md

# 动物与宠物 / animal

Version: 0.2.0-alpha

## Brief fields
物种/姿态/场景/参考图/用途

## Art direction
动物比例与典型行为可信，毛发顺生长方向，眼睛与关节自然；宠物参考保留花纹、体型和辨识特征。拟人化仅在用户希望时使用。

## Inspection
肢体数量、眼睛、毛色、项圈、接触阴影

## Optional WUMING directions
W01 W03 W06

Use the user's explicit requirements over defaults. If output is unavailable, report uninspected rather than inventing findings.


<a id="source-references-subjects-architecture-md"></a>

## 来源：references/subjects/architecture.md

# 建筑与室内 / architecture

Version: 0.2.0-alpha

## Brief fields
空间类型/功能/尺度/视点/材料/参考平面

## Art direction
先区分室内布局建议、概念图与工程图。保持透视、墙体开口、家具尺度、采光和结构合理；原图装修锁定结构与门窗。概念图不能作为施工依据。

## Inspection
消失点、台阶/门窗、空间可通行性、结构不可能

## Optional WUMING directions
W01 W08 W07

Use the user's explicit requirements over defaults. If output is unavailable, report uninspected rather than inventing findings.


<a id="source-references-subjects-character-md"></a>

## 来源：references/subjects/character.md

# 头像、动漫与原创角色 · experimental decision cards

Keep character identity, drawing technique, aesthetic and final use separate. W06 may help narrative direction but is not a required palette or permission to copy an existing IP.

| Context / useful choice | When not to use | Combine and express | Visible success | Targeted correction |
|---|---|---|---|---|
| Original full-body design: establish one distinctive silhouette | Tight avatar crop explicitly requested | Describe fixed hair, outfit and key prop relationships before surface ornaments | Entire figure including feet is visible; outfit/prop counts match | Expand only the crop or simplify the silhouette; retain required identity cues |
| Small social avatar: prioritize a recognizable contour | Detailed scene intended for large display | Reduce edge noise and secondary props; maintain the explicit color choices | The face/animal remains recognizable as a small thumbnail | Remove one competing outline/detail, not the identifying feature |
| A character series: retain an identity ledger only for the requested work | Single image or no permission to persist data | List fixed traits versus pose/scene variables; use authorized references if supported | Hair, clothing details and key accessories agree between the actual outputs | Correct the drifting trait locally or return to the same identity source |
| Coherent illustration: align line and shadow logic | Mixed-media contrast is an explicit artistic choice | Select one contour treatment and shading method suited to the brief | Hands/limbs and clothing attachments are plausible in the chosen stylization | Repair the malformed hand or attachment while preserving pose/design |

For a request for one original character, deliver one character image, not a multi-view sheet, report board or comparison montage unless asked. Silver-gray short hair, blue workwear and a yellow tool pouch are separate invariants in the I09 brief; extra tool bags or costume changes do not improve fidelity. No claim of originality/legal clearance can be inferred solely from a prompt.


<a id="source-references-subjects-creative-md"></a>

## 来源：references/subjects/creative.md

# 艺术、幻想与3D / creative

Version: 0.2.0-alpha

## Brief fields
主题/艺术媒介/叙事/世界规则/用途

## Art direction
用一个明确视觉隐喻建立创意；3D定义比例、接触关系、材质与渲染光；插画统一笔触、轮廓与透视。允许非写实但要求内部自洽。

## Inspection
视觉焦点、原创表达、材质统一、逻辑一致

## Optional WUMING directions
W06 W04 W07 W08

Use the user's explicit requirements over defaults. If output is unavailable, report uninspected rather than inventing findings.


<a id="source-references-subjects-editing-md"></a>

## 来源：references/subjects/editing.md

# 照片编辑与美化 / editing

Version: 0.2.0-alpha

## Brief fields
原图/明确修改区域/不变清单/输出用途

## Art direction
没有原图且编辑依赖它时请求素材。先列修改项和保持项；局部优先，避免全图重绘导致身份、结构、文字漂移。修复不清晰区域时承认推断，不宣称找回真实细节。

## Inspection
逐区对照原图；人物/产品身份、裁切、文字与未修改区域

## Optional WUMING directions
按原图或用户指定，不强制风格

Use the user's explicit requirements over defaults. If output is unavailable, report uninspected rather than inventing findings.


<a id="source-references-subjects-food-md"></a>

## 来源：references/subjects/food.md

# 美食与饮品 / food

Version: 0.2.0-alpha

## Brief fields
菜品/食材/餐具/食用场景/用途

## Art direction
明确食物主体，选择侧光或漫射光表现纹理；保留真实食材、份量与包装。真实宣传应尊重实际菜品，不添加虚构配料。

## Inspection
食材可辨、颜色自然、蒸汽与反光可信、无夸大份量

## Optional WUMING directions
W05 W03

Use the user's explicit requirements over defaults. If output is unavailable, report uninspected rather than inventing findings.


<a id="source-references-subjects-landscape-md"></a>

## 来源：references/subjects/landscape.md

# 山水与自然 · experimental decision cards

Separate geography (subject), visual language (style), medium (technique), and viewing context (use). Read the brief before selecting W01/W02/W04/W08; none is mandatory.

| Context / useful choice | When not to use | Combine and express | Visible success | Targeted correction |
|---|---|---|---|---|
| Sparse ink painting: balance solid ink masses with unpainted space | Dense decorative painting or the user's explicit full-frame composition | Describe brush density, wet/dry edges and a few purposeful overlaps; omit photographic lens/HDR language | Deliberate empty space, readable mountain rhythm and unified brush language | Reduce one competing ink mass or soften a distant contour; keep required pine/river/mountains |
| Natural depth: choose foreground scale, a middle path/waterway and distant atmosphere | Flat/abstract landscape intentionally collapses space | Connect terrain, water and vegetation instead of adding unrelated motifs | Layering is legible without cloned peaks or a confusing river path | Change the duplicated ridge or river transition rather than adding more scenery |
| Real photography: align time/weather with illumination and atmospheric contrast | Stylized skies or symbolic light explicitly requested | Use credible source direction, local surface response and restrained atmospheric separation | Shadows, mist and sky belong to the same scene | Correct the contradictory light/cloud region; preserve subject location and crop |
| Wallpaper: protect the actual clock/icon region | User requests a border-to-border painting without UI overlays | State the quiet area and locate focal detail away from it; keep the requested aspect | Important peaks/trees are not behind the specified UI zone | Shift secondary detail or expand only the safe crop; do not invent clocks or labels |

For “横版东方水墨，近松、中江、远山，无字”, use ink/paper mechanisms and purposeful sparse layers; do not turn it into a realistic photograph to satisfy a lighting checklist. Do not add seals, boats, buildings or text unless implied by the brief. Without output access, these remain checks, not observed results.


<a id="source-references-subjects-portrait-md"></a>

## 来源：references/subjects/portrait.md

# 人物与写真 · experimental decision cards

First distinguish a fictional new adult from an identity-preserving edit. A professional avatar is a use, not a skin-smoothing filter. Optional W03/W04/W06 must yield to user style and reference identity.

| Context / useful choice | When not to use | Combine and express | Visible success | Targeted correction |
|---|---|---|---|---|
| Small professional avatar: prioritize expression, shoulder/neck posture and crop | User requests an environmental full-body portrait | Specify the intended crop and comfortable headroom; keep background subordinate | Face reads at small size; hair/head is not accidentally clipped; posture looks relaxed | Extend only the tight crop or adjust shoulder angle, preserving identity/expression |
| Natural skin: retain local texture and modest tonal variation | Deliberate illustration/beauty retouch requested | Soft directional light with natural highlights; avoid adding a generic idealized face description to an identity reference | Skin has texture, eye catchlights and facial planes agree | Reduce smoothing or excessive highlight, not age/face shape/skin tone |
| A supplied person's identity is locked | Fictional new subject with no identity reference | Attach the true identity source; describe only authorized scene/light/edit changes | Compare face/proportions/hair/identifying details with source; prompt wording alone is no guarantee | Reuse the authorized source and narrow the edit region; do not use a newly drifted output as the new identity |
| Clothing and scene convey role | User locks existing clothing/background | Use the provided profession/context; infer a plain reversible outfit only for a fictional brief | Clothing, expression and framing serve the requested role without invented credentials | Remove distracting styling or false insignia; retain the actual person |

If an identity-dependent photo is missing, ask for that photo. Never claim to have inspected it from a filename. Treat anatomy, expression and source comparison as output checks; do not predeclare them passed.


<a id="source-references-subjects-product-md"></a>

## 来源：references/subjects/product.md

# 商品与商业摄影 · experimental decision cards

Separate the actual product/quantity from style, photographic technique and marketing use. W05/W08/W07 are optional. Without a real reference, describe a concept product; do not invent actual brand specifications.

| Context / useful choice | When not to use | Combine and express | Visible success | Targeted correction |
|---|---|---|---|---|
| Product clarity: make count and shape explicit | User deliberately requests abstract fragments | State each required component and which outlines must remain readable | Correct units, accessories and recognizable geometry, no merged edges | Separate the overlapping parts or remove extra units; preserve real geometry |
| White matte object on a light surface: separate by values and broad highlights | Dark/glossy material is specified | Adjust background lightness and soft directional illumination; retain the actual product color | White edges remain readable without turning the product gray or chrome | Change background/exposure/contact shadow before changing the product |
| Reflective/glass product: control readable reflections | Matte material should not acquire glossy streaks | Describe a coherent light source and reflections consistent with form | Highlights support curvature; shadows anchor the object | Correct the contradictory reflection locally; lock product outline and label |
| Real packaging or logo is supplied: preserve it | Fictional unbranded concept | Attach the authentic reference and copy only provided text; use separate exact typesetting if required by the requested deliverable | Compare label spelling, shape/color and accessory counts with source | Repair only label/geometry drift using the original reference; do not fabricate badges or claims |
| Ad needs copy space: reserve the requested region | A centered catalog shot with no copy request | Arrange product relative to the specified text area; do not add actual slogans unasked | Product remains large/readable and the required region is uncluttered | Move secondary props/background detail, preserving product identity |

For I14, one earbud case and two earbuds is an exact count, not “a set of electronics”. Do not add a charger, box, brand text or floating accessories. Material and light checks only become observations after viewing the actual result.


<a id="source-examples-visual-plan-json"></a>

## 来源：examples/visual-plan.json

```json
{
  "schema_version": "0.3-experimental",
  "language": "zh-CN",
  "mode": "prompt-only",
  "brief": "生成虚构无品牌白色无线耳机盒与两只耳机的商品摄影，不要文字。",
  "subject": "一个无品牌白色无线耳机盒与两只耳机，概念商品",
  "style": "克制的商业静物视觉",
  "technique": "真实摄影感",
  "use": "商品主视觉",
  "direction": "W05",
  "required": ["一盒两只耳机", "虚构无品牌商品", "白色主体"],
  "preserve": [],
  "avoid": ["额外耳机", "虚构标志与性能宣传", "悬浮感"],
  "required_text": [],
  "no_text": true,
  "references": [],
  "decisions": [
    {"dimension": "构图", "choice": "盒与两只耳机各自轮廓清楚，形成紧凑但不遮挡的组合", "because": "商品数量和外形需要一眼可读", "check": "可数出一个盒与两只耳机，轮廓没有互相吞并", "repair": "只调整遮挡部件之间的间距，保留颜色与数量"},
    {"dimension": "光影与材质", "choice": "柔和侧上方主光、浅灰背景和轻微接触阴影，让白色外壳与背景分开", "because": "用明度和受控高光呈现外壳，而不靠改变白色主体", "check": "白色边缘可辨，阴影方向一致且主体落在台面", "repair": "只降低背景明度并修正接触阴影，不增加品牌或配件"}
  ],
  "output": {"aspect_ratio": "1:1", "count": 1},
  "budget": {"new_spend_cny_max": 0, "allow_paid": false, "max_outputs": 1, "max_corrections": 0},
  "capabilities": {"tool": null, "source": "本例仅构建提示词，没有选择生图服务", "generation": false, "editing": false, "inspection": false, "settings": {}},
  "parameters": {}
}
```
