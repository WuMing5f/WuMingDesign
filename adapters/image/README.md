# Image adapter preflight

The design knowledge and frozen prompts do not import provider SDKs. Adapter code lives here; `scripts/wuming.mjs probe` selects a **code-owned** registry entry. Descriptors never execute arbitrary modules or shell commands. All current operations are read-only, offline and non-billable.

Only `manual-subscription` is implemented. Its probe requires original, hashed access receipts and operator observations; it returns BLOCKED or READY_FOR_MANUAL_RUN plus blockers, provider_calls=0 and runtime_compatibility_tested=false. It does not invoke ChatGPT/Gemini, log in, verify an account remotely or certify supplied evidence. Unknown versions/fees/quota remain blocked. A future executable adapter must expose capability checks, enforce the same budget ceiling before requests, preserve errors/attempt logs and archive originals/receipts without coupling the provider to subject/style knowledge.

Descriptor array, stored beside private receipts:

```json
[{
  "id": "actual-host-id",
  "adapter": "manual-subscription",
  "actual_model_version": null,
  "actual_tool": null,
  "image_generation": null,
  "new_session_per_run": null,
  "remaining_images": null,
  "incremental_cost_cny": null,
  "settings": null,
  "model_evidence": null,
  "quota_evidence": null,
  "cost_evidence": null,
  "session_evidence": null
}]
```

Replace null only after observing the actual value. Evidence fields use a relative path and SHA-256. Eight single-image runs are needed for the four-brief first round on one model. Receipt parsing is a human responsibility at present; there is no provider compatibility claim.

Keep image-generation access separate from language-model prompt-construction access. A local embedding model, coding-agent CLI or text endpoint is not a verified image-generation backend. Do not read billing credentials or invoke paid endpoints to guess capabilities.
