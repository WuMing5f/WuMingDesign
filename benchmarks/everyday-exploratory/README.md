# D8 — Functional design exploration (zero incremental budget)

Date: 2026-11-30. Tested skill baseline: commit `739de1a5ca91d9d0dd704563adc263acf69b93d5`. Frozen briefs: B04/B05 in benchmarks/briefs.json (blob 144063cfdcd75e5cfb371191a7874b997aed7861). Read actual Web Design and Infographic SKILL.md files (blobs a03aeea7bfae05d2f3c70774cbfd85338798df75 and 40d613697b5fca171ea602cbbfd566daf2e088d6). One in-context implementation per brief, with local verification and one web correction. These are exploratory executions, NOT independent Skill installations, isolated matched runs, blinded comparisons or measured uplift. No additional paid service.

## B04 — FIELD

[Exact tested HTML source](B04-field.html), Git blob 25ee04215315b51f3e78c9370016f32d9bae568c, SHA-256 8fe93924912aeb17807e65d09c3e9cdb5819e805d5722b2fdeee296ee95fa040.

- All three named sections present: research, publications, contact. Missing factual content explicitly marked. No invented publications, metrics, testimonials or contact address.
- Chromium 144.0.7559.96 via Playwright. The local file URL was blocked by the browser administrator policy; the HTML text was rendered via the browser test harness's set_content on a blank document. No deployment.
- 360, 768, 1440 px viewport tests: no horizontal overflow, three nav links and CTA plus footer link all navigated to correct hash, no JavaScript page errors.
- Mobile keyboard test in a fresh page: six Tab stops match home, research, publications, contact, research, home; Enter activates link.
- Text contrast checks (selected pairs): body 11.73:1, muted 5.89:1, CTA 7.62:1, art label 10.54:1. Not a comprehensive accessibility audit.
- Initial mobile nav targets measured 23.09375 px high. Revised mobile CSS to min-height 44px and verified all three are 44px high. Re-ran responsive and interaction checks; passed. An intermediate keyboard harness check reused a clicked page and failed; fresh-page retest passed. No visual blind score or independent reviewer.
- Visual inspection of rendered desktop and initial mobile pages: clear typography, whitespace and coherent palette. Content placeholders reduce practical readiness for a real lab; user-provided content is required. Screenshots retained locally, not uploaded.

## B05 — Iteration

[Exact tested SVG source](B05-iteration.svg), Git blob b456efb185e3c09dfe2bab765e16deeb385273fc, SHA-256 e3540e0f53c6d02078be75261e105b743ba7455c090a137cdebb1f941c96cf1e.

- XML parsing confirms exactly three semantic nodes and editable text labels: Brief, Prototype, Review.
- Exactly three directed edge records: Brief→Prototype, Prototype→Review, Review→Prototype.
- CairoSVG rendering succeeded; visually checked arrowheads, dashed feedback path, text readability and no overlaps. No unrelated nodes or claims.

## Lessons and next gate

Candidate Skill instructions remain frozen until matched evidence is available. Suggested Web Design refinement: explicitly check touch-target dimensions and keyboard focus from a fresh page, plus responsive visual inspection. Infographic acceptance should verify both declared edges and rendered arrow geometry, not only count labels. These are concrete QA findings, not measured improvements attributable to a Skill.

No actual independent external model interface at verified zero incremental cost. Browser connector returned originating context unavailable; local environment has no Codex/Claude/Ollama/skills-ref CLI and public download DNS resolution failed. Therefore real host installation, trigger accuracy and model-to-model comparison remain blocked; formal image pilot remains 0/12. D8 not accepted for public release.
