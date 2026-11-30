# D8 图片专项工程审查 · 第一轮

基线：`2a63a79c8c45e54422a4e288add730fdf49bfd34`，PR #8 head；施工分支 `d8/image-evidence-audit`。`fetch` 后与交接提交没有差异。仓库仍为 private，PR #8 为 OPEN/DRAFT，base 是 `d7/alpha-validation`。本轮不合并、不更改权限、不发布产品。

## 审查范围与结论

阅读 AGENTS、management、core、Image Design 全部 26 个文件、library 的索引/机器目录/12 个风格/30 个模板、image-studio 协议/20 个任务/历史报告、CLI、packages 清单、release、docs。历史其他技能仅作为模块/分发关系的审查背景，不做产品功能研发。

现有结构可保留：core 是共享方法，library 是可选知识，skills/wuming-image-design 是自包含产品，benchmarks 管理实验，packages 保存候选版本。Image Design 不依赖仓库外的脚本、API Key、core 或 library；所需知识已随包提供。不要把共享方法与独立产品包合并，也不重建其他七个技能。

| 项目 | 证据与判定 |
|---|---|
| Agent Skills 格式 | 官方规范允许的 name/description 正常；官方 skills-ref 从固定上游提交安装后验证 PASS。不是仅靠自有正则判断。 |
| 按需加载 | SKILL → ART_DIRECTION → 相关主体/方向；所有 25 个 Markdown 相对引用在隔离目录中可解析。实际 Agent 的选择和读取行为尚未测试。 |
| 独立安装 | 将实际 ZIP 解到临时 `.agents/skills/wuming-image-design/`，核对 26 文件、CRC、Git blob、源码逐字节、包内引用。文件安装 PASS；真实宿主触发 C 组仍 NOT_RUN。 |
| Prompt | 主体、艺术风格、技法、用途已可区分；八种方向明确可不使用。中英文版本与 Skill 自包含，普通 Prompt 模式不会自动获得 reference 文件，这与 C 组必须分开评估。 |
| 冗余和冲突 | 通用 Prompt 汇总九类主体，语言有重复；中文山水条目“保证写实光影”对水墨任务可能过约束，而主体知识允许有意抽象。library 模板还夹带重复场景词。这些属于待验证风险，本轮不改变冻结 B 组 Prompt。 |
| 分发一致性 | Image Design ZIP SHA-256 `4f8ab41df432217f6fe6009fa018a9b8a4a0baa411e06dd6f848f5d1a8f2f288`；26 文件与当前源码完全相同。清单的旧 source_commit 不能单独证明过期：实际文件一致，因此不重打包、不虚增版本。 |
| 既有结果 | 两张探索样图和两次错误展板的历史记录不等于正式对照。原始二进制不在仓库，本轮无法重新检查其视觉内容或复算其图片哈希；只确认记录存在。正式有效样本仍为 0。 |

## 已复现并整改

| 优先级 | 缺陷 | 实际处理 |
|---|---|---|
| P1 | v2 可让不存在的 PNG、空 reviewer_id、未知费用进入 SUCCESS 和偏好统计 | 负例实际得到 2 SUCCESS、B 胜 1；保留标明 synthetic 的复现日志。v3 核验实际文件、哈希、原图尺寸/CRC/像素流、版本、Prompt、会话/费用证据及独立盲评声明。 |
| P1 | v2 把 brief_pass=true、无关键缺陷作为生成 SUCCESS 门槛，容易只比较被挑选的好图 | v3 将生成和质量分开；任务不符/有关键缺陷的真实图仍保留，在 quality_failures 统计，不用好图替换失败。 |
| P1 | 费用没有强制归档，无法机械阻止不明费用样本进入本轮结果 | 计划预算固定 0；已执行记录需费用及调用日志证据。probe 缺版本/额度/费用/隔离证据即 BLOCKED；不代替真实账户和人工核验。 |
| P2 | 默认计划漏 I09 | 默认改为 I01/I06/I09/I14，每个模型 8 个输入、4 对；冻结任务内容不变。 |
| P2 | validate/pack 不支持单技能范围，参数被忽略；打包会夹带 AppleDouble 元数据 | 增加显式 skill-id 范围，遍历排除 `._*` / `.DS_Store`；D8 测试只打包 Image Design。首次基线 validate 曾因旧行为遍历八个清单，之后未再扩大测试范围。 |
| P2 | CURRENT_TASK 仍指向 D7 | 更新到 D8，并区分工程验证、正式生图和监理验收。 |

实现保留原有规划/随机盲排/CLI 入口，仅抽出证据模块和人工订阅入口预检；没有引入第三方运行依赖。v1/v2 的旧证据不能自动迁移成 v3；未执行计划需重建，原日志保留。

## 真实能力与边界

- 本轮新增模型调用 0，图片 0，新增费用人民币 0 元。未购买、充值、调用计费 API 或下载生图模型。
- 内置 image_gen 工具可见，但未暴露精确模型版本、可核验免费额度/费用与独立会话证据，因此没有以它开展冒充正式试验的调用。
- 浏览器运行时 `agent is not defined`；原生浏览器清单检查又超时重置。无法核验 ChatGPT/Gemini 登录状态、额度或模型版本，不能说账户没有免费额度。
- 本地可见 Ollama 命令和 nomic-embed-text 缓存；服务端口检查未返回可用模型列表，没有检测到可实际调用的已验证生图后端。Codex/Claude CLI 的存在不等于零预算图片生成能力。
- 人工 adapter 仅做预检，不包含 ChatGPT/Gemini 的实际调用实现，不宣称平台兼容；后续实现需满足同一 probe/证据接口。
- 本轮没有真实宿主自动触发、独立图片模型对照、质量盲评、角色一致性实验或新作品入库。没有证据支持更改艺术方法或声称效果提升。

文件哈希只能验证归档一致性，不能证明 provider 真的执行过调用。模型/会话/费用凭据的语义、作品是否独立单图及盲评身份仍须人工审查；v3 不是防伪认证服务。当前原图校验器仅接收非隔行、8-bit 灰度/RGB/RGBA PNG；JPEG/WebP、调色板/16-bit/隔行 PNG 保留原件并报告不支持，不能改格式冒充原始输出。

## 规范及验证工具来源

- [Agent Skills 规范](https://agentskills.io/specification)。入口简短、资源按需披露；格式验证不等于实际调用或审美效果验证。
- [官方 skills-ref 源码](https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref)，固定提交 `83021e2be457a9b6679148719c1f6074f0ad975e`，Apache-2.0 工具，仅在仓库外临时安装。没有把第三方实现复制进项目。
- 直接 `uvx --from skills-ref==0.1.0 skills-ref` 未提供该命令（提示另一 executable），未执行提示的替代入口；随后审阅官方 pyproject/CLI/validator，从固定官方源码运行成功。这一失败也保留在日志。

## 本轮验收与回退

审查与软件整改待监理验收；D8 图片效果验收未通过。下一轮应先提供可核验的已授权免费生图入口，再逐一在新会话运行四个任务的 A/B，每组一次，保存原图/回执并交给至少两位独立盲评者。C 组待真实宿主安装，D 组待许可证核验。当前不扩展其他七个产品。

本轮施工提交独立于 D8 基线；回退时只 revert 本轮提交，保留既有 D1–D8 分支、候选 ZIP 和历史记录，不 reset 或改写历史。
