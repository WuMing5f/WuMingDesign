# Adapt a visual plan to actual tools

Keep art direction independent of provider names. First inspect what this host actually exposes: generation, editing, reference attachment, output inspection, and individual accepted settings. A text-model label does not identify its image backend.

| Observed capability | Adaptation | Honest fallback |
|---|---|---|
| Natural-language generation | Express subject, visual choices and constraints directly; preserve exact user copy | Supply the finished prompt if no render tool is callable |
| Only a short prompt accepted | Keep hard content/invariants and the few highest-impact choices; omit rationale and redundant adjectives | Disclose any material constraint that cannot fit; do not replace it with style-name stuffing |
| Named setting is exposed | Put it in the tool argument only with a valid observed value | If unsupported, express a best-effort visual intention and note that enforcement is unavailable |
| Actual edit/reference input | Attach the right image in its supported form; assign identity/style/edit-target roles | Missing target is a blocking input; unsupported editing is not permission to generate a similar replacement |
| Exact crop/text not enforceable | Ask for the intended framing in prose; use a separate text layer only if the user wants that deliverable | Do not claim exact pixels, editable typography or character-perfect copy without checking |
| Output inspection exists | View the original output at useful scale, compare with the brief and references | NOT_INSPECTED when output is inaccessible |

Do not put all optional settings into a request just because another provider accepts them. Do not invent a model version, seed, guidance scale, reference strength, lossless edit guarantee or hidden rewritten prompt. Record observed limitations instead. The optional compiler accepts a caller-provided list of supported setting names; that list must come from tool documentation/schema, not memory. It rejects a proposed setting outside that list and never calls providers.

Use the caller's budget and requested count. Do not add “style exploration” renders to a single-image request. No account setup, purchasing, API-key extraction or automatic paid fallback. Keep errors and partial artifacts; do not reroll formal experiments. Normal creation can still use an authorized available tool when the hidden generator version is unknown, while reporting that uncertainty. Formal benchmark admission remains a separate gate.

No platform runtime compatibility is claimed by this file. Providers such as OpenAI Image, Gemini, FLUX or Seedream require their own actual capability/version/cost verification before a compatibility claim. User preference storage and remote image retrieval are outside this candidate.
