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

An internal plan can be a few sentences. For reproducible execution use [VISUAL_PLAN](VISUAL_PLAN.md): retain the user brief, four dimensions, requirements and decisions; place actual capabilities/settings in their own section. The helper checks completeness and invariants, not beauty. A quality claim requires actual output and independent evaluation.
