# Optional executable visual-plan contract

Use for an inspectable handoff/debug/experiment, not as a form the end user must fill. The agent interprets the brief and makes the choices; the helper only validates and compiles them. It does not select style from keywords, call a model, inspect an image, prove zero-cost access or certify reference availability.

Resolve paths from this skill's directory, independent of the working directory:

```sh
python3 <skill-root>/scripts/visual_plan.py <plan.json>
python3 <skill-root>/scripts/visual_plan.py <plan.json> --text
```

Python 3.9+ standard library only; no setup, API key, network or persisted state. Without Python use the same reasoning contract directly in prose. See the complete [software example](../examples/visual-plan.json); it is an authored input, not a model-generated or visually validated output.

Required fields: `schema_version: 0.3-experimental`, `mode` (generate/edit/prompt-only/critique), original `brief`, separate `subject/style/technique/use`, `decisions` with dimension/choice/because/check/repair, `budget` and actual capability observations. Optional `language` is zh-CN or en; compose field values in that language. `required/preserve/avoid/required_text` are arrays of exact constraints. `direction` is null or an optional W01–W08 identifier and is never substituted for the actual visual description.

`output` holds requested count/aspect intention. `budget` must have `new_spend_cny_max: 0`, `allow_paid: false`, caller-authorized `max_outputs` and `max_corrections` (normally zero extra corrections). Unsupported execution returns BLOCKED; prompt-only can work without a generator. Version/fee receipts for formal trials live in the separate benchmark protocol, not in an ordinary creative plan.

`references` distinguish edit-target, identity, style and content; each records an id and observed available boolean. For edits a target and explicit preserve list are required. Do not claim availability from a filename; actually access/inspect/attach it as the host supports. Unavailable references or edit capability do not permit silently generating a substitute identity.

`capabilities` describes the observed host, not a guessed provider preset: generation/editing/inspection booleans and optional source of the tool schema. `settings` maps an accepted setting name to its observed type (string/boolean/integer/number), optional enum/minimum/maximum. `parameters` holds the proposed settings. The helper rejects unknown names, wrong types, out-of-range and unobserved enum values. Name/type checking still cannot verify that an operator's schema description is true; read the actual tool contract.

Outputs: status, compiled prompt, supported parameters, blockers, inspection/repair checklist and remaining correction allowance. PLAN_READY is a valid plan, not execution authorization. PROMPT_READY is text-only. `provider_calls: 0` and `image_quality_verified: false` always. Exit code 0=ready, 1=invalid input, 2=execution blocked. Even `--text` keeps exit code 2 on blockers; do not execute its prompt as an edit workaround.

Keep only observable choices in the compiled prompt; because/check/repair stay in the internal plan for inspection. Never log raw private references or preferences without the user's request.
