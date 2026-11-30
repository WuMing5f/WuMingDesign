# WUMING Image Design · 0.3.0-experimental

One image-design skill: contextual art direction, subject knowledge, actual-tool adaptation and observed-image critique. The four expanded subject records cover landscape, portrait, character and product work; remaining subject/style records are inherited v0.2 knowledge, not newly validated methods.

This is a separate installable candidate, not a replacement for the frozen v0.2 product. No visual uplift, automatic-trigger reliability, model compatibility, marketplace approval or release license is established.

## Use

Install the complete `wuming-image-design/` directory using your host's supported Skill mechanism. For a project-local directory-based host, use its `.agents/skills/wuming-image-design/` location if supported. Avoid loading v0.2 and this candidate with the same ID in the same scope. No external service or API key is bundled. Actual image generation still requires an available tool and the caller's budget.

In a compatible host, explicitly invoke `$wuming-image-design` with your brief, or let the host select it when it supports automatic discovery. This package allows implicit invocation; that configuration alone does not prove host discovery. Plain chat without Skill loading can use [中文 Prompt](PROMPT.zh-CN.md) or [English Prompt](PROMPT.en.md).

Examples:
- `$wuming-image-design 画一幅水墨山水，横版，右上留白，不要摄影感，也不要文字。`
- `$wuming-image-design 只给提示词：一盒两只白色无品牌耳机的商品摄影，不要多余配件。`
- `$wuming-image-design 把我提供的照片背景换成灰绿，保留人物和裁切。`

[Art Director](references/ART_DIRECTOR.md) makes contextual decisions; the [knowledge index](references/ART_DIRECTION.md) loads only relevant craft. [Tool adaptation](references/TOOL_ADAPTATION.md) separates observed capabilities from visual intent; [Critic](references/CRITIQUE.md) checks actual outputs and scopes repairs.

Optional executable helper: [visual-plan contract](references/VISUAL_PLAN.md), [authored software input](examples/visual-plan.json), `python3 <skill-root>/scripts/visual_plan.py <plan.json>`. Python 3.9+ standard library; no model calls, dependencies or data persistence. Text-only use needs no Python. A valid plan is not a rendered image or proof of good design.

All knowledge and scripts are inside this folder. The parent repository, its benchmarks, sibling skills and downloaded research tools are not runtime dependencies. Licensing and external distribution remain pending owner approval.
