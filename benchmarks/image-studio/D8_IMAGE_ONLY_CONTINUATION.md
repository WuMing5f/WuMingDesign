# D8 image-only continuation

Owner narrowed scope to Image Design; all seven other skills and their earlier outputs are retained, but development and tests are frozen. Incremental budget RMB 0. No paid inference, no repository publication or merge.

## Actual exploratory image calls

These are from the same long ChatGPT project conversation, not isolated matched runs. Exact underlying generator version, actual executed prompt and seed are unavailable. No independent review.

| ID | Brief | Actual image dimensions | Disposition |
|---|---|---|---|
| EXP-001 | I01 landscape | 1672 × 941 | Exploratory single image; pine, river, misty mountains, no text. |
| EXP-002 | follow-up portrait/product | 1536 × 1024 | FAILED_WRONG_DELIVERABLE — fabricated report board, no eligible standalone output. |
| EXP-003 | I06 portrait | 1254 × 1254 | Exploratory single image; gray backdrop, natural skin, fictional adult subject, tight top crop. |
| EXP-004 | I09 character | 1536 × 1024 | FAILED_WRONG_DELIVERABLE — generated comparison board with unsupported claims instead of standalone full-body character. |

EXP-003 and EXP-004 are new in this session. I14 has no qualifying standalone image. Two usable exploratory single images across four calls; 0 eligible A/B outputs; 0 verified matched pairs. Invalid boards must not be used in marketing or scored as evidence. No image binary was uploaded to GitHub.

### Artifact provenance

- EXP-001 generation ID fc0cdcc3-f93a-444f-bfe4-cbfa6ef2b668; SHA-256 e20b097bd61b4e5a41f6cd1260e1dbc1c9bdc0f989850160365d69bb72e4c6e0.
- EXP-002 generation ID f50320a4-3ccb-4c80-a331-9ac196003726; SHA-256 2deb5ea8e9a15b58dc638280ba07ec7f762d759c17db50603baa7b7580a1f2c8.
- EXP-003 generation ID ba1151cf-7040-4666-8f94-ebb5991c3aa9; SHA-256 80eb2561bfe07f61af78e632f784aa7988d547a94f25058e3cf32e6b36400492.
- EXP-004 generation ID 79d8b365-54af-495c-ab62-a9d82d2bc4e1; SHA-256 e6a1c4eea19f32a7ea45b0f54d7719f98a24f9246e052f0cc5f0748d33c7d132.

## Executed offline preparation

Node v22.16.0 executed the exact v2 script (Git blob 6a9d691052a44a8ec934738a2ca1a070ae0d48eb) and verified the exact frozen Chinese prompt (blob d9e7dcd12439bb6ecf3f3c9f7abb7f55536308c2). Selected I01, I06, I09, I14 from frozen briefs. Plan command produced 16 independent inputs, 8 paired review records, two candidate hosts (ChatGPT and Gemini; exact model versions unconfirmed). All result records NOT_RUN. Summary executed: 16 NOT_RUN, 0 SUCCESS, 8 unreviewed/ineligible pairs. Checked symmetric single-image constraint, no WUMING prompt in raw arm, ZIP CRC and entry counts. No provider calls in offline tests.

Local user deliverables, not committed binaries:
- WUMING_Image_Pilot_D8_v2.zip: 25 files, SHA-256 ec2bee33635417fbc738eb694c33c8c4072db7b3459297926466dc3728f7fc98.
- WUMING_Image_Exploratory_Evidence_D8.zip: 4 files (two PNGs and records); SHA-256 d262ca9563998fee32cc79c05c1acea385d95fb03cb5d074bf3bc521bda6e748.

To reproduce planning with the full repository: prepare models.json using the actual verified free-access models, then run:
```sh
node scripts/wuming.mjs plan ./image-pilot models.json 1 I01,I06,I09,I14
node scripts/wuming.mjs summary ./image-pilot/private-plan.json ./image-pilot/results.json ./image-pilot/review.json
```

## Next gate

Repeated wrong deliverables indicate this context is unsuitable for isolated experiments; no further image generations in this session. Use new independent sessions with only one input each, no earlier project history or example board. Record actual model, tool, settings, single-image delivery, isolation and brief fidelity. Stop when free quota is exhausted. The sample count is a smoke test, not statistical proof. Do not change frozen Skill v0.2 based solely on contextual outputs. Real host installation, independent models and formal blind review remain blocked here.
