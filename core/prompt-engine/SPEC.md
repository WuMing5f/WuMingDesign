# Prompt engine contract

Manual composition is supported now; automatic runtime engine is not implemented.

Input fields: goal, audience, medium, required content, constraints, references, allowed tools, aspect ratio/dimensions, design direction, revision scope. Output: normalized brief, selected principles, optional style/template ID, composed prompt, supported tool settings, inspection checklist.

Compose in order: subject and purpose → medium and framing → hierarchy and layout → palette/type → light/material → exact copy and reference constraints → exclusions → deliverable. Substitute all template variables. Omit irrelevant fields. Avoid conflicting adjectives and parameters unsupported by the actual model. If image model only accepts plain text, express the constraints in natural language; if a platform has explicit dimensions or reference inputs, keep those as tool settings, not fabricated text syntax.

Example: user asks for an elegant wireless-earbud launch visual. Use P05 and S11 only if appropriate: preserve reference geometry, large three-quarter product on right, clean matte charcoal surface, realistic rim light, left negative space, no invented text. For an image-only generator produce no-copy hero visual; add exact marketing text later in editable layout if requested.
