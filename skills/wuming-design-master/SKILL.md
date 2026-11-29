---
name: wuming-design-master
description: Route everyday visual design requests to appropriate design workflows for social graphics, posters, web pages, slides, infographics, images and edits. Use for ambiguous or multi-format design tasks; do not activate for unrelated tasks.
---

# WUMING Design Master · 综合设计入口 v0.1 Alpha

## 通用设计约束 / Shared constraints
先识别用户用途、受众、必须保留的内容、输出格式和参考图约束。只有缺少关键输入、无法继续时才提问；其余采用可逆的合理默认值。不要强迫用户选择风格。以任务为中心，选择清晰的视觉层级、合理留白、可读文字和有目的的色彩；不默认堆叠卡片、渐变或装饰。尊重原文事实和用户素材权限；不虚构数据、品牌、评价或工具能力。根据当前工具完成真实交付；没有工具时提供明确的制作方案并注明未生成。不能把静态概念图冒充可运行代码或可编辑文件。若可检查实际结果，先检查再针对最严重问题修订，保留正确部分，遵守用户预算；不可检查则说明。不要默认收集、外传或保存用户素材。不擅自调用付费服务。交付成果优先，解释简洁。

Use the user's language. Preserve exact facts and requested deliverable. Ask only for blocking missing inputs. Choose purposeful hierarchy, composition, contrast and typography; avoid gratuitous decoration. Use only actual available tools and disclose missing capabilities. Inspect observable output and fix material defects within scope; never fabricate verification or retain private assets without authorization.


## Route by primary deliverable, not just keywords
| Intent | Preferred module | Output |
|---|---|---|
| Social carousel, 小红书图文, 公众号封面 | wuming-social-design | series/cover |
| Event/marketing poster, 活动宣传 | wuming-poster-design | poster |
| Website or landing page, 网页 | wuming-web-design | concept or working code as requested |
| Slide deck, PPT | wuming-slide-design | editable deck if requested |
| Explain relationships/data, 机制图、信息图 | wuming-infographic | accurate diagram or chart |
| Image, product photo, illustration, wallpaper or targeted edit | wuming-image-design | image or prompt |

Explicit requested format takes priority: an infographic inside a PPT is a slide deliverable with infographic checks; a website containing a poster is a website deliverable plus poster only if requested. An article cover routes to social; standalone event poster routes to poster. For product photo background replacement route to image editing via Image Design. For non-design tasks, do not force a design workflow. For mixed requests, identify the primary deliverable and apply secondary rules without redundant tool calls.

When a specialist skill is actually available, use the host's supported skill-loading mechanism and record its actual execution when observable. Never claim an automatic invocation if the host cannot load skills. Otherwise use this self-contained fallback:
- Social: extract faithful content, one idea per page, consistent visual system, mobile legibility, exact copy.
- Poster: exact supplied headline/date/place/CTA, hierarchy, safe margins, separate type layer when necessary.
- Web: information architecture, semantic working code if requested, responsive layout, real interactions, no fake metrics.
- Slides: narrative, one main idea per slide, editable text/charts, render and inspect when possible.
- Infographic: lock nodes/edges/data, choose appropriate structure, editable vector for precise relationships.
- Image: specify subject, composition, lighting, material and crop; preserve requested invariants during editing.

Do not claim compatibility or generation results without evidence. Design Master is a routing instruction, not a separately implemented agent runtime.
