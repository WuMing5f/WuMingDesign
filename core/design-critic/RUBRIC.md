# Design Critic — v0.1.0

Assess the actual artifact at target scale; if unavailable record NOT_INSPECTED. Each dimension: 1=major failure, 2=multiple material problems, 3=usable with improvements, 4=strong with minor issues, 5=exceptionally effective and polished. Use NA only when a dimension genuinely does not apply; record why and normalize over applicable dimensions. Do not infer objective aesthetic superiority from self-assessment.

| Dimension | Observable evidence |
|---|---|
| Brief fidelity | Correct audience, deliverable, exact facts, constraints and reference integrity |
| Composition/hierarchy | Focal point, reading order, alignments, safe margins |
| Color/typography | Palette coherence, readable contrast/type, language accuracy |
| Craft | Geometry, rendering, material consistency, spacing, implementation quality |
| Usability | Intended task, legibility, accessibility and medium-specific behavior |
| Originality | Purposeful design decisions without unnecessary template repetition or unauthorized copying |

Critical gates: misleading factual output, unauthorized reference use, wrong deliverable, missing essential copy, nonfunctional promised action, or severe accessibility failure. A critical failure cannot be averaged away. Proposed release gate mean >=4 and no applicable dimension <3; independent human review and matched comparisons still required.

Report format: observable defect → severity (critical/major/minor) → targeted correction → preservation constraints → verification evidence. Self-critique is advisory; benchmark reviewers must not be told which arm produced the output.
