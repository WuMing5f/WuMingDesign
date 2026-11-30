# Offline CLI smoke report

Date: 2026-11-30. Tested source commit `1c11810f78bd35d17e12947512f126447d1c5f7c`. Node.js v22.16.0. Exact script Git blob `c271f990d5ca7e14268fc43fe30e20b89b51857a` and exact Chinese prompt blob `d9e7dcd12439bb6ecf3f3c9f7abb7f55536308c2` verified locally. Selected I01, I06, I14 task records copied from the repository. No network or provider calls.

| Check | Result | Scope |
|---|---|---|
| `node --check` | PASS | Exact CLI source |
| `plan` | PASS | 12 inputs, 6 pairs, 2 candidate hosts (ChatGPT/Gemini), one repeat; exact model versions still to be selected before testing |
| `summary` on initial results | PASS | 12 NOT_RUN, 0 SUCCESS, 6 unreviewed/ineligible pairs |
| I20 missing source fixture | PASS | Rejected |
| Existing output directory | PASS | Rejected, no overwrite |
| `validate` | PASS | Eight synthetic skill fixtures only |
| `pack` | PASS | Synthetic filesystem fixture, 8 skill IDs, 9 files, all SHA-256 manifest entries verified |
| Preference mapping | PASS | Synthetic result rows only; not model evidence |
| Unknown settings exclusion | PASS | Synthetic rows with null settings excluded |

An internal operator/reviewer pilot ZIP was generated locally with 12 inputs, private plan, unfilled results, separate review sheet and exact script/prompt. The ZIP is not committed; do not share operator data with reviewers. Actual image generation: 0/12. Full-repository package build, official validator, host installation/trigger checks and independent model comparison remain open. No public release or paid inference calls. Earlier D7 status described the Node CLI as unexecuted; this report supersedes that portion only. All other release gates remain in force.
