# WUMING Image Design：v0.3 实验候选交付与差距审查

2026-12-01（Asia/Shanghai）。阶段仍为 D8；本轮交付独立可安装的 `0.3.0-experimental`，不晋升正式产品。施工分支 `d8/image-design-v03-candidate`，Base `7f479fea173ac68a284c35feff8a96fc5211a312`。开工 fetch 后，PR #8 与 #9 的 head 均与交接一致；本轮叠加于 PR #9，不从 main 施工。最终 Head 以本轮 Git 提交及关联草稿 PR 为准。

## 1. v0.2 审查与竞争差距

冻结源码 `skills/wuming-image-design/` 已有独立知识包、九类主体、八个可选艺术方向、双语 Prompt、模型说明和评审清单。原 26 文件 ZIP 的逐字节检查仍通过，现有评测工具的 19 项回归测试仍通过。完整前轮审查见 [D8_IMAGE_AUDIT.md](D8_IMAGE_AUDIT.md)。

目前没有合格的跨模型视觉对照样本，不能证明审美、成功率或修改成本优于基础模型。探索样张和失败展板继续保留原证据分类。

| 目标 | v0.2 差距 | 本轮最小整改 | 尚未证明 |
|---|---|---|---|
| 根据意图作设计决策 | 主要是原则、风格和参数建议，条件与修正动作不够明确 | 四维语义方案；条件→选择→理由→可见检查→局部修正 | 是否改善实际出图 |
| 按需专业知识 | 已有主体索引，但深度不均 | 深化山水、人像、动漫、商品四类；其他知识继承 | 其余主体的专业深度 |
| 工具适配 | 说明不能直接约束错误参数或引用 | 使用实测工具契约；可选编译器拒绝未知参数、缺失参考和超量输出 | 任一图片平台运行兼容性 |
| 图片质量评审 | 清单缺少缺陷优先级与保留项 | 观察→严重度→可能原因→修正→复查；没有图片就 NOT_INSPECTED | 评审准确率、修正效果 |
| 易用交付 | 不能把配置存在当作自动调用成功 | 独立 ZIP、项目内安装、五案显式调用检查 | 原生自动发现和隐式触发 |

## 2. 代表性竞品：只比较可核验的公开工程行为

研究对象按提交固定；阅读公开说明、SKILL 和许可文本，未执行其脚本、引入其代码或复制其知识库。下列都是静态审查，未做同模型图片对比。

| 对象与固定源码 | 许可核验 | 看到的可借鉴方法 | 与本轮候选的边界 |
|---|---|---|---|
| [花叔 Design](https://github.com/alchaincyf/huashu-design/tree/59065698ad63f87ea1532c126c87f488d4f93fd6) | 该提交根 LICENSE：MIT | 上下文艺术指导、方案探索、样本与打磨循环 | 主要覆盖 HTML 等设计产物；默认多方案流程需要另行匹配单图预算，未验证其图片质量 |
| [宝玉 image-gen](https://github.com/JimLiu/baoyu-skills/tree/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-image-gen) | 仓库 LICENSE：MIT | 具体 provider、参考图、参数、批次、错误处理和偏好配置 | 生图操作层较完整；本轮不引入账户配置和付费调用，未验证其审美表现 |
| [OpenAI ImageGen](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen) | 该 Skill 目录 LICENSE.txt：Apache-2.0 | 优先使用实际内置工具、明确参考用途、具体可执行描述、编辑保留项 | 工具执行基础值得遵循；是否需要额外艺术指导，要由同预算实验判断 |
| 模型原生优化 | 当前无已核验的优化器/生图版本组合 | 必须作为强基线，不能只与短原始句比较 | 本轮未执行，不推测其优势或劣势 |

专业决策规则仍是待验证的原创工程假设。长期优势需要来自视觉数据、真实失败整改与授权原创资产，不能由上述静态对比推出。

## 3. 已实现的最小艺术指导结构

`experimental/wuming-image-design/` 独立运行：自然语言需求 → 主体/风格/技法/用途分离 → 按需读取专业知识 → 内部视觉方案 → 实际工具适配 → 观察图片 → 预算内定向修正。没有新增服务、数据库、固定关键词分类器或 provider SDK。

- 入口 `SKILL.md` 优先保留用户选择，推断可逆默认值；八种方向可以完全不选，不要求用户填表。
- `references/ART_DIRECTOR.md` 和四个主体记录提供适用/不适用、组合、指令、观察与修正方法。知识是可执行建议，尚未成为经图片实验验证的规则。
- `references/TOOL_ADAPTATION.md` 使用宿主实际能力。普通授权创作不要求实验室版本回执；正式评测仍需严格的版本、费用、隔离和盲评证据。
- `scripts/visual_plan.py` 是可选的标准库工具，不负责艺术判断或生图。检查原始需求、四维字段、预算、引用和实际参数类型，输出 Prompt、检查点、修正备选。无 Python 时仍可用文字执行 Skill。
- 缺原图/身份参考、未知参数、超出数量预算均不会被悄悄绕过；没有观察到图片时不产生质量分数。人工传入的能力声明仍需核验，脚本不能证明其真实性。
- `PROMPT.zh-CN.md` / `PROMPT.en.md` 可复制使用；`agents/openai.yaml` 配置显式与隐式调用入口，不代表宿主已自动发现。

编译器回归中补齐了两类边界：工具参数中的数量不能与计划数量冲突；不可用的指定参考不能被丢弃后继续生成。艺术方向索引也去除了必须选方向的歧义。没有依据未生成的图片编造“视觉缺陷整改”。

## 4. 实际安装、检查与证据

本节保留首轮候选快照与当时的检查结果。后续面向其他工具的自用试用包见第 7 节；旧 ZIP 不覆盖。

最终包：[ZIP](../packages/experimental/wuming-image-design-0.3.0-experimental.zip)，[逐文件清单](../packages/experimental/wuming-image-design-0.3.0-experimental.manifest.json)。32 文件，SHA-256：

候选代码/打包提交：`0d639238b6704a68f220cebc0f044d6b025ea35f`。下面的原始日志与行为记录归档于后续文档提交。

```text
32cf2ea061fe86c6bd755314f2e7ead55e447c579aafe6a74e51537163ab8991
```

已解包安装到当前项目根的 `.agents/skills/wuming-image-design/`，逐字节与最终源码/ZIP 对齐。此目录不是本仓库运行依赖，未覆盖全局 Skill。可用的显式输入示例：

```text
$wuming-image-design 画一幅水墨山水，横版，右上留白，不要摄影感，不要文字。
$wuming-image-design 只给提示词：一个白色耳机盒和两只耳机的商品摄影，不要多余配件。
```

独立助手显式读取安装后的 Skill，仅按需加载引用，执行四类提示词需求和一个缺图编辑需求；原始响应见 [forward-check.json](../benchmarks/image-studio/v03-engineering/forward-check.json)。这些是实际指令行为检查，没有调用图片工具、没有图片、没有图像盲评分数。它们不能证明宿主原生自动发现，也不能证明图像质量提升。设计理解模型的精确版本没有回执，不能算跨模型测试。

| 本轮实际检查 | 结果 |
|---|---|
| `python3 scripts/image-candidate.test.py` | 14/14，通过真实 CLI、编辑缺图、参考可用性、参数/数量/文字、独立解包和可复现打包边界 |
| `node --test scripts/image-evidence.test.mjs` | 19/19，原证据工具回归通过 |
| `python3 scripts/check-image-package.py` | v0.2 原包 26 文件/25 链接一致；原 SHA 保持 |
| skill-creator `quick_validate.py experimental/wuming-image-design` | 通过 |
| `uvx --python 3.12 --from <pinned-skills-ref> skills-ref validate experimental/wuming-image-design` | 官方固定源码 `83021e2be457a9b6679148719c1f6074f0ad975e` 验证通过 |
| 已安装目录的 `visual_plan.py examples/visual-plan.json` | PROMPT_READY，provider_calls=0，image_quality_verified=false |

完整实际命令和输出：[checks.log](../benchmarks/image-studio/v03-engineering/checks.log)。清单/校验程序在仓库外路径的独立解包执行也通过。格式、依赖、行为与视觉效果是分别检查的；未在本轮运行的平台不列为兼容。

## 5. 可执行的零预算视觉测试方案与阻塞

本环境暴露图片工具，但没有取得严格实验需要的实际后端版本、零新增费用凭证与独立会话能力证据；此前浏览器连接失败也没有解除。本轮没有购买、配置付费回退或调用图片模型。新增图片 **0**，正式视觉对照 **0**，新增费用 **人民币 0 元**；只使用本地工具与当前已有助手环境。

后续首先核验合法可用的后端与免费/已有订阅额度，并用冻结 v0.2 做必要基线。满足后再冻结独立实验计划：

| 新实验组 | 输入路径 |
|---|---|
| A | 原始需求，直接生图 |
| B | 同一需求，经预先冻结的模型常规优化流程，再生图 |
| C | 同一需求与候选通用 Prompt，保存实际提交文本 |
| D | 安装候选完整 Skill，保存按需引用、视觉方案与实际提交文本 |
| E | 固定提交、许可和工具配置的竞品 Skill；相同图片预算 |

这些是**拟定五组，尚未执行**。已有 protocol v3 的 A=原始、B=WUMING 标签不变；不得把新 B=原生优化混入旧协议，必须新建明确的协议版本再跑。B 的优化器如不能观察，就记不可取得；不能把猜测的隐藏优化结果当实测。E 的运行方式与额度不满足时记录缺组，不以模拟响应补齐。

任务先用 I01/I06/I09/I14。每后端 4 任务 × 5 组 × 1 张 = 20 张；两后端 40 张仅为有条件计划，不是额度或执行承诺。相同生图后端/版本、比例、参考、输出数、尝试次数、预算，独立新会话；生成失败也归档，不挑最佳图、不额外重抽。单次可用率和盲评偏好先评首张。多轮修正另开等预算实验并报告额外耗时和费用，不能混入首张结果。记录完整可取得的 Prompt、原图、参数、费用、失败、文件哈希和独立盲评；设计模型和图片模型分别记录。65% 是目标，当前无此成绩。

## 6. 本轮文件、验收与后续

新增候选源目录、ZIP/manifest、`scripts/package-image-experiment.py`、`scripts/image-candidate.test.py`、本审查与实际检查记录；新增 `.gitignore` 排除 AppleDouble、缓存和项目私有安装。管理状态仅链接本轮，不替换历史。正式 `skills/`、`library/`、`core/`、v0.2 候选包与另外七个 Skill 无改动。

第一批工程验收：独立安装、规范校验、可移位脚本、参数和引用阻止机制、五案提示词行为已完成。待验收后才推进下一轮；未完成的是真实图片基线、两模型适配、匿名视觉评审、自动触发测试、原创作品库和正式包晋升。

下一阶段只建议解除一个真实生图后端的版本/费用/会话阻塞，跑四类冻结基线，识别具体失败后再修改候选。竞品质量和 65% 偏好目标要靠数据检验，不增加长期架构来替代。

回退：正式 v0.2 不受本轮影响；停止加载或移走本轮项目内 `wuming-image-design` 安装目录即可停用候选。本轮草稿分支未合并，删除/重做前先保留实验档案。公开发布、许可证、上架、收费与合并仍需所有者批准。本轮没有正式发布或外发用户数据。

## 7. 面向其他 AI 工具的自用试用包

所有者明确要求“先做一个 Skill，让其他 AI 工具试试”，本次据此补齐试用交付，仍在同一 D8 实验分支，不晋升正式版。此增量 Base `d5d7a72ed29485891e71d0b7c168d25cc515b71d`，PR 总体 Base 保持 `7f479fea173ac68a284c35feff8a96fc5211a312`。

- [完整 Skill ZIP](../packages/trial/wuming-image-design-0.3.0-experimental-trial.zip)：33 文件，含新增中文安装教程、完整知识、双语 Prompt、可选脚本和试用题。
- [单文件知识版](../packages/trial/WUMING-Image-Design-0.3.0-trial.md)：合并入口、全部 Markdown 专业知识与数据示例，共 26 个源文件。所有相对知识链接转换为文内链接；不包含可执行脚本，不等同于原生 Skill 安装。普通聊天工具需要实际能读附件或长文本。
- [中文安装与首次试用](../experimental/wuming-image-design/INSTALL.zh-CN.md)：按官方文档说明 WorkBuddy 上传入口、Claude Code / Cursor 目录与调用方式；这些平台未实际运行本包，文档入口不是兼容性实测。其余工具使用自己的安装机制。

打包实际命令：

```sh
python3 scripts/package-image-experiment.py packages/trial/wuming-image-design-0.3.0-experimental-trial.zip --portable-text packages/trial/WUMING-Image-Design-0.3.0-trial.md
```

ZIP SHA-256 `1b401ed67b20350087f9b0755ccb2fb92e53a15dd006f08798be8f3a212eadce`；单文件 SHA-256 `95f6095159214ec82fe3ea513dec4660ede2e6355d6e293c7bd2707a1f502817`。文件哈希与来源见 [试用清单](../packages/trial/wuming-image-design-0.3.0-experimental-trial.manifest.json)。旧项目内安装已先核对未被改动、备份后再更新，33 文件与源码/试用 ZIP 逐字节匹配。

新增两项必要打包测试：单文件保留九类主体知识且内部链接可解析；缺失/外部知识依赖拒绝输出。现有 14 项候选检查保持通过，当前共 16 项候选 + 19 项证据回归通过；两种 Skill 规范检查、原 v0.2 包核对与已安装脚本运行均通过。实际命令输出见 [trial-checks.log](../benchmarks/image-studio/v03-engineering/trial-checks.log)，最终包/源码/安装比对见 [trial-install.json](../benchmarks/image-studio/v03-engineering/trial-install.json)。本增量未更改艺术指导正文、主体知识或生图执行规则；此前五案为原检查记录，本轮未冒充在其他 AI 中重新测试。

实际修改：候选 README、示例、安装教程；打包工具、软件测试；试用产物和验证记录；本报告及管理状态。冻结 v0.2、其他七个 Skill、原候选 ZIP 与历史日志不变。新增费用人民币 0 元；新生成图片 0，正式视觉对照仍为 0。用户接下来在其他工具试用后，按教程提供真实输入与结果；优先修复实际出现的问题。停用/回退沿用第 6 节的方法，旧安装备份保留于本地私有目录。

## 8. GitHub 展示整理

所有者要求缩减未实现内容并优化展示。本增量 Base `6119a0cc29157e5974ff562173753ba54e3c8489`，继续使用 `d8/image-design-v03-candidate` 与草稿 PR #10。重写首页与中文快速开始、更新 packages 下载索引，并新增 `docs/assets/wuming-image-design.svg` 原创矢量页头；首页只保留 Image Design、真实下载入口、安装方式、使用示例与简短试用状态。暂停产品、未上线渠道不再作为首页导航；工程证据折叠展示，已有成果文件保留。

用户选中的水墨山水需求作为首页示例，要求解释设计选择的句子移为可选补充。页头是代码绘制的文字标识与抽象图形，不是生成作品或视觉效果证据。通过 `qlmanage -t -s 1400 -o /tmp docs/assets/wuming-image-design.svg` 生成预览并实际查看；修正了窄视口裁切，保留可缩放比例。离线检查三份 README 的 28 个本地链接、SVG XML 与无外部嵌入内容，结果通过；`git diff --check` 通过，试用 ZIP 哈希不变。未改动 Skill 内容、打包产物或运行代码，本轮不重复软件回归或生图测试。

GitHub 仓库简介从 `DesignSkill` 更新为聚焦图片艺术指导的中文介绍，新增 `agent-skills`、`image-design`、`art-direction`、`ai-image-generation` 四个相关标签。仓库仍为 private、默认分支仍为 main。README 改版位于施工分支，待 PR 验收合并后才影响默认首页；本轮没有合并、发布、许可或权限变更。新增图片模型调用 0、新增费用人民币 0 元。

回退：可单独 revert 本次展示提交；仓库简介可恢复为 `DesignSkill`、标签恢复为空，不影响 Skill 或试用包。
