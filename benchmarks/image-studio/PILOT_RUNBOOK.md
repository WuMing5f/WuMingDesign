# Image Studio — manual matched pilot

No API access or spending required by this tool. Use existing authorized AI accounts and respect their usage limits. Record exact model/version, host and actual generator tool. No automated cross-provider calls are made.

## Protocol v2 (D8)
Regenerate all unexecuted v1 plans. Both arms include the same single-image delivery constraint: no evaluation reports, comparative boards, scores, or unrelated text. Use fresh independent sessions; do not include prior outputs, reports, labels, or project history. A verified SUCCESS now requires `output_kind: single_image`, `isolated_session: true`, `brief_pass: true`, an empty `critical_defects` array, known settings, exact model/tool, aspect and one attempt. Human operators must verify these fields against actual outputs, not infer them from filenames. Wrong deliverables are FAILED; useful but non-isolated samples belong in a separate exploratory log, never the paired preference totals. Preserve failed attempts without rerolling.

## Setup
Copy models.example.json to a new local models.json; replace both placeholders with actual model and host names. Run from repo root:

```sh
node scripts/wuming.mjs plan ./pilot-smoke ./models.json 1 I01,I06,I14
```

With two eligible model/host combinations this creates 12 inputs (3 briefs × 2 arms × 2 models × 1 repeat). This is only a smoke test. For a screening pilot use 3 repetitions and six briefs (I01,I02,I06,I09,I14,I18), totaling 72 planned outputs for two models.

## Operator (not blinded)
- For each private-plan.json run, open a fresh session in the specified model/host; paste only its input file. A=raw brief, B=raw brief plus WUMING v0.2 Chinese universal prompt. Do not paste the plan, other outputs or expected arm into the session.
- Match actual generator, aspect ratio, settings and one-attempt budget. No manual refinements, rerolls or selecting best of several. If a provider cannot offer a single image/attempt, record actual behavior and exclude mismatched pairs from the single-pass comparison rather than silently cherry-pick.
- Save outputs named by blind ID only; fill results.json including exact actual model/version, tool, aspect, attempts, settings, costs if known, failures and limitations. Do not substitute screenshots or fabricate tool details. If model version cannot be observed, state limitation and do not mark as a verified SUCCESS. Use FAILED or UNSUPPORTED as appropriate and record why.
- Keep private-plan.json and inputs away from reviewers. Give them only review.json, the original task briefs and de-identified outputs; remove metadata that reveals arm. If an arm fails, retain that failure in results; reviewers need not compare missing images.

## Review
At least two independent reviewers each receive a copy of review.json, fill reviewer_id, choose left/right/tie and note composition, brief fidelity, craft and critical defects. Score with the Design Critic rubric separately if needed. Record disagreements, do not collapse into one fictional rater. Keep original results and all failed attempts.

```sh
node scripts/wuming.mjs summary ./pilot-smoke/private-plan.json ./pilot-smoke/results.json ./pilot-smoke/review-rater1.json
```

Summary counts all run statuses and eligible paired preferences, grouped by model. It excludes unmatched actual versions/tools/settings or incomplete pairs from preference totals but not from failure/missing counts. Run for each rater separately; no statistical inference or proof of generalization. For formal release use repeated trials, independent review, matched settings and separate skill-installation experiments. This tests Prompt uplift only, not automatic Skill invocation.

Status: no eligible matched model runs completed yet. D8 exploratory evidence and limitations are recorded in [D8 report](D8_ZERO_BUDGET_REPORT.md).
