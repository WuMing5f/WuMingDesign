# Image Studio — zero-budget manual matched pilot

## Current protocol: v3

Generate new plans with the current CLI; preserve historical v1/v2 plans/results and their producing commit. Never relabel an old/exploratory sample as a formal v3 result. Product v0.2 Chinese/English prompts and the twenty briefs remain frozen. This experiment tests **Prompt conditioning**, not installed Skill invocation or visual backend quality in isolation.

First round: I01/I06/I09/I14, one attempt per arm per model. Use an authorized existing subscription/free allowance or verified local backend; incremental budget CNY 0. No purchases, billable inference, automatic top-ups or limit bypass. For each arm use an independently fresh session with only that run's input. Both arms keep the identical single-image/no-report delivery wrapper. No best-of selection, rerolls or added iterations.

## Before any generation

1. Verify the actual image model/version and tool; language model labels alone do not identify the downstream image generator. Verify zero incremental cost and remaining quota, session isolation and actual settings. Unknown fields stay unknown, not made-up defaults.
2. Prepare a capability descriptor for `manual-subscription` using the interface in [adapters/image](../../adapters/image/README.md). Save version/quota/cost/session receipts privately and record their hashes. Run `node scripts/wuming.mjs probe ./capabilities.json`. BLOCKED means no inference call; README claims or a visible tool do not establish free access. READY_FOR_MANUAL_RUN is an operator-attested preflight, not a successful provider test.
3. Copy models.example.json, replacing placeholders with the verified exact version and host, then:

```sh
node scripts/wuming.mjs validate wuming-image-design
node scripts/wuming.mjs plan ./pilot ./models.json 1 I01,I06,I09,I14
```

One model creates 8 inputs and 4 pairs; two create 16 inputs and 8 pairs. Planning makes **zero** model calls. Keep private-plan.json and inputs away from reviewers. Each input and the private plan have SHA-256 links. Archive the frozen Skill/Prompt version and source SHA with the run.

## Operator records

Use results.json from the new plan. Evidence paths resolve relative to the results file's directory; files must be nonempty, within that directory and match SHA-256. References use `{"path":"receipts/file.txt","sha256":"<actual 64 hex digest>"}`. Keep personal account details and keys out of GitHub; preserve authorized raw receipts locally.

- Every row keeps `blind_id` and `plan_sha256`; include all rows even if NOT_RUN. FAILED/UNSUPPORTED requires `failure_reason`. Preserve every failed attempt and its output/receipts if available; do not reroll it into a success. An executed record with unverified cost cannot be admitted by this zero-budget summary; retain the raw log and resolve or report the verification blocker, never fill a fictional zero.
- SUCCESS means a generated, auditable artifact, **not** a high-quality artifact. Record actual model/version (matching planned version), actual tool, one attempt, known nonempty settings, actual elapsed milliseconds, `output_kind: single_image`, actual aspect, unique `session_id`, `isolated_session: true`, and original `output_path`, `output_sha256`, `width`, `height`.
- `submitted_prompt` is the exact prompt actually submitted and must match the frozen input hash. Also archive the final generator prompt if accessible; if hidden, record that limitation rather than reconstructing it as an actual tool instruction.
- `model_evidence`, `session_evidence`, `execution_evidence` point to actual receipts. `cost` is `{"amount":0,"currency":"CNY","incremental_cny":0,"evidence":{"path":"...","sha256":"..."}}` only when zero is verified; existing subscription charges can be recorded in their actual currency/amount while verified incremental cost remains zero.
- A human operator checks receipt meaning and the original artifact before setting `operator_verified: true` and `evidence_kind: formal`. Exploratory, concept, software fixture and externally published assets are separate categories; tests must never enter results as real images.
- Record `brief_pass` as an honest boolean and all `critical_defects`. Poor outputs remain in the dataset and count in `quality_failures`; do not screen them out before comparing arms. A PNG containing a report board is not an eligible standalone sample even if technically valid.
- Current byte checker supports original non-interlaced 8-bit grayscale/RGB/RGBA PNG. It checks chunks, CRC, dimensions, compressed scanlines and aspect (one-pixel rounding). Preserve other original formats and report unsupported; do not re-encode/crop to fabricate compliance. This tool does not prove authenticity, isolation or image quality by itself.

## Blind review and summary

Give at least two independent reviewers separate review.json files, the briefs and de-identified original outputs, never private-plan.json/inputs or tool traces revealing the arm. For each scored review set a real pseudonymous `reviewer_id`, `blinded: true`, `independent_of_operator: true`, and observed notes. The software checks mapping, identity declaration and settings equality; humans still verify reviewer independence and receipt semantics. Do not fabricate a second reviewer.

```sh
node scripts/wuming.mjs summary ./pilot/private-plan.json ./pilot/results.json ./pilot/review-rater1.json
```

Summary validates original files and evidence before computing counts. Settings are compared canonically so JSON key order cannot change eligibility. Report raw failures, missing/unsupported calls, quality failures and preferences per reviewer/model. A single repetition is a smoke test; `release_ready` stays false. Do not infer general uplift or cross-model compatibility from software tests, one reviewer or one output.

C group requires actual installed Skill use with load/trigger evidence; D requires a licensed and inspected comparator. Prompt authoring and visual rendering must be evaluated separately using an identical downstream image backend when comparing prompt writers. Asset admission additionally needs work ID/name, subject, direction, request, obtainable prompts, model/parameters, original image, quality review and rights state. Do not publish any candidate or portfolio without owner approval.

Historical v2 behavior and non-isolated exploratory outputs remain documented in D8_ZERO_BUDGET_REPORT.md and D8_IMAGE_ONLY_CONTINUATION.md. Current actual execution and blockers: [round 1 record](d8-audit/REPORT.md).
