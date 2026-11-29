# Model and platform adaptation

Do not hardcode vendor-specific assumptions. Detect available capabilities from the actual environment: text, image generation, image editing, image inspection, code execution, editable artifact support. Choose output path accordingly.

| Capability | Adaptation |
|---|---|
| Text only | Produce design spec/prompt/code text, disclose lack of render |
| Image generation | Natural-language visual brief plus actual supported settings |
| Image editing | Preserve untouched regions and reference identity; compare if inspectable |
| Code execution | Implement requested artifact and run accessible checks |
| Multimodal inspection | Critique actual artifact, not invented observations |
| Skill loading | Read portable SKILL.md; validate installation on target host |

ChatGPT, Claude, Gemini, MiniMax, DeepSeek, Codex, WorkBuddy, Midjourney and FLUX are target candidates, not tested compatibility claims. No platform-specific package is released. Check model/version, permissions, tool support and platform rules before adding an adapter.
