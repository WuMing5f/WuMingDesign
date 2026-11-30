---
name: wuming-image-design
description: Create or edit images from a natural-language request, build image prompts, and critique visible images. Use for landscapes, portraits, original characters, product photography and other picture creation. Does not build websites, slide decks or data diagrams.
metadata:
  version: "0.3.0-experimental"
---

# WUMING Image Design · v0.3 experimental

Turn the user's brief into the image they asked for. Make useful art-direction decisions without requiring the user to learn design or prompt syntax. This candidate has engineering/behavior checks, not proven visual uplift.

## Understand and choose

Keep four dimensions distinct: **subject** (what), **style** (visual language), **technique** (how rendered), and **use** (where seen). A landscape is not automatically ink, cinematic is not a subject, and a wallpaper is not a technique. Preserve explicit choices; infer reversible defaults for gaps. Ask only for a missing input that would materially change the result, such as an unavailable photo needed for an identity-preserving edit.

Read [art-direction decisions](references/ART_DIRECTOR.md) when forming the visual plan. Select a relevant subject through the [knowledge index](references/ART_DIRECTION.md); read only that record and, if useful, one optional W01–W08 direction. For exact text or covers read [scenario recipes](references/SCENARIOS.md). A mixed request may need a second subject; do not load every reference. Eight named directions are optional methods, not new art movements or mandatory branding.

Form a compact internal plan: intent; the four dimensions; required content; edit/identity invariants; reference roles; composition, color, light or material decisions with reasons; output constraints; and observable success checks. Choose on meaning and context, not fixed keyword-to-style rules. Do not add people, props, slogans or elaborate scenarios just to look designed. For a precise brief, add less.

## Adapt and deliver

Read [tool adaptation](references/TOOL_ADAPTATION.md) before execution. Use the actual tool's exposed schema and capability evidence; no model-name guessing or invented seeds/settings. Keep this design-understanding step separate from the downstream image generator. Use a supported built-in image tool when available and within the caller's scope and budget. Do not acquire API keys, install a backend or use a paid fallback on your own.

- **Prompt-only:** provide a copyable prompt in the user's language. No image calls.
- **Generate:** generate the requested image/count when tools and budget permit; otherwise deliver the complete prompt and state what could not be rendered. Do not replace a single image with a report board, a montage of alternatives or a fabricated comparison.
- **Edit:** inspect and attach the authorized target using supported inputs; identify edit target versus style/identity references. Preserve non-target regions and specified identity. Without the necessary reference or actual edit capability, request the missing input or explain the limit; do not silently substitute a new subject.
- **Critique:** inspect the actual image. With no accessible image, mark NOT_INSPECTED and request it; do not invent defects, scores or success.

The optional [visual-plan contract](references/VISUAL_PLAN.md) and `scripts/visual_plan.py` validate/compile an internal plan into a prompt and supported settings. Use them for reproducibility, handoff or debugging when useful; plain-text operation needs no Python, script or external service. This helper never renders, authenticates or calls a model. Keep internal plans out of ordinary user replies unless requested; do not persist private images or taste data by default.

## Inspect and repair

Use [visual critique](references/CRITIQUE.md) after an observable output. Check the brief and invariants before aesthetic preferences, then the subject-specific failure checks. Identify the most consequential visible defect and its likely cause; preserve successful regions. If another call is authorized and fits the remaining budget, make one scoped correction and inspect it. Otherwise deliver the artifact plus a concise defect/repair note. No automatic variants or unlimited rerolls.

Deliver the requested image or prompt first, with only the assumptions/limitations needed to use it. Exact submitted prompt and actual generator prompt are different: preserve the latter only when exposed. Ordinary creation need not wait for a laboratory model-version receipt; formal experiments require the caller's stricter frozen-version, isolation, cost and blind-review protocol. Do not claim unseen checks, platform compatibility or a percentage improvement.
