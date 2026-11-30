# D8 第一轮施工交付记录

日期：2026-11-30（用户时区 Asia/Shanghai）。阶段：图片专项审查、独立包安装检查、零新增费用入口核验和评测工具整改，等待监理验收。

- 仓库：WuMing5f/WuMingDesign，private；PR #8 OPEN/DRAFT，仍未合并。
- 施工分支：`d8/image-evidence-audit`。
- Base SHA：`2a63a79c8c45e54422a4e288add730fdf49bfd34`，fetch 后与交接一致。
- 工程实现提交：`b41c7144869c48da31d3f7fb9c92c4f53ea25404`。最终 Head SHA 和草稿 PR 地址在本轮交付消息/PR 中给出，避免在自身提交中产生循环哈希。
- Node：v26.5.0；Python：3.9.6；官方验证器通过 uv 使用 Python 3.12。
- 新增生图调用：**0**；新增原始图片：**0**；新增正式 A/B：**0**；累计可核验有效跨模型对照仍为 **0**。
- 本轮新增支出：**人民币 0 元**。未购买 API、充值、开服务或调用计费推理。

## 已完成

1. 核验远端 D8、PR 和本地工具，独立建分支；检查全部指定模块的结构、知识包、源码和候选包。
2. 实际复现旧 v2 接受不存在图片/空 reviewer/未知成本并给出 B 胜。记录见 [负例输出](v2-negative-control.json)，明确为软件合成复现。
3. 协议 v3 增加计划/输入哈希、原图文件/PNG/尺寸、模型/会话/提交 Prompt/调用/费用回执、独立盲评声明和一致参数检查；拒绝未知费用进入本轮正式结果。不静默迁移历史证据。
4. 区分“生成成功”和“质量合格”，保留差图和关键缺陷；修正默认任务漏 I09。
5. 增加 Image Design-only 校验/打包和元数据过滤；实际打包 26 个文件并校验全部 SHA-256。原有 ZIP 与 26 个源码文件一致，无需改版本。
6. 从固定官方源码运行 Agent Skills 格式验证；在临时安装目录再次验证并生成 available_skills 元数据。没有声称真实宿主触发已通过。
7. 建立代码注册式人工订阅预检接口，记录三个入口均 BLOCKED；没有实现或宣传 ChatGPT/Gemini 运行兼容性。
8. 更新 D8 当前任务、协议、验收状态；Image Design 及其他七个 Skill 的源码、知识库、候选 ZIP 全部未改动。

完整发现及优先级：[工程审查记录](../../../docs/D8_IMAGE_AUDIT.md)。

## 实际执行的验证命令

以下均实际运行，完整 stdout/exit code 在 [checks.log](checks.log)。不存在图片的反例和测试 PNG 都是软件夹具，不是实测生图或原创作品。

```sh
node --check scripts/wuming.mjs
node --check scripts/image-evidence.mjs
node scripts/wuming.mjs validate wuming-image-design
node --test scripts/image-evidence.test.mjs
python3 scripts/check-image-package.py
node scripts/wuming.mjs probe benchmarks/image-studio/d8-audit/capabilities.json
node scripts/wuming.mjs pack /tmp/wuming-d8-audit/image-candidate wuming-image-design
uvx --python 3.12 --from /tmp/wuming-d8-audit/agentskills-agentskills-83021e2/skills-ref skills-ref validate skills/wuming-image-design
uvx --python 3.12 --from /tmp/wuming-d8-audit/agentskills-agentskills-83021e2/skills-ref skills-ref validate /tmp/wuming-d8-audit/image-candidate/wuming-image-design
uvx --python 3.12 --from /tmp/wuming-d8-audit/agentskills-agentskills-83021e2/skills-ref skills-ref to-prompt /tmp/wuming-d8-audit/image-candidate/wuming-image-design
git diff --check
```

| 验证 | 实际结果 |
|---|---|
| Node 语法和图片专项校验 | PASS，仅 Image Design |
| 回归套件 | **19/19 PASS**；包括真正启动 CLI 的 validate/pack/plan/summary，默认 8 个输入、4 对、全 NOT_RUN |
| 负例 | 缺图、篡改哈希/PNG、错误尺寸、未知/非零费用、重复会话、错误模型/Prompt、空盲评者、旧协议、错误映射、路径逃逸、空参数、探索/合成资产均被拒绝 |
| 不挑选好图 | 存在关键缺陷的合成输出保留在生成分母，并计入 quality_failures |
| 图片包 | 26 文件、25 相对引用、CRC、Git blob、源码字节和独立路径 PASS |
| 官方验证 | 固定上游 SHA `83021e2be457a9b6679148719c1f6074f0ad975e`，源码包与迁移目录均 PASS |
| 手动入口预检 | 三个 BLOCKED；provider_calls=0；详见 [报告](capability-report.json) |

复现官方工具：用 `gh api repos/agentskills/agentskills/tarball/83021e2be457a9b6679148719c1f6074f0ad975e` 在仓库外下载、解压，再运行上述 uvx 命令；第三方工具不随本项目分发。PyPI 同名包未提供所需 CLI 的首次尝试失败，已记录并改用官方固定源码。

## 文件变更

- 运行实现：scripts/wuming.mjs；新增 scripts/image-evidence.mjs、adapters/image/index.mjs。
- 验证实现：新增 scripts/image-evidence.test.mjs、scripts/check-image-package.py。
- 运行和交接文档：adapters/image/README.md、benchmarks/image-studio/PILOT_RUNBOOK.md、management/CURRENT_TASK.md、management/D8_STATUS.md、release/ALPHA_CHECKLIST.md。
- 审查和执行证据：docs/D8_IMAGE_AUDIT.md 及本目录 REPORT.md、checks.log、capabilities.json、capability-report.json、v2-negative-control.json。

## 生图阻塞与未完成事项

内置 image_gen 未提供精确版本/费用/隔离回执；浏览器运行时不可用，未取得账户验证；本地只发现 embedding 缓存，未核验到可运行的生图后端。**未知不等于额度为零或模型不支持**，因此只记录未核验，不编造外部调用或参数。

I01/I06/I09/I14 的 A/B 均未运行；没有原图、生成耗时、费用回执或图片质量评分可交付。C（真实安装并调用）、D（许可核验后的同类 Skill）、独立盲评、原创图库新作入库、基于图片结果的艺术方法优化及跨模型兼容性均未完成。不能据 19 个软件测试判断图片质量提升。

下一验收：先批准本轮工程整改，再提供可核验的零新增费用独立生图入口，按 v3 每次新会话完成八个单图输入/模型并留原件，交至少两位独立盲评者。没有在等待期间自动进入下一阶段、安排定时任务或扩展其他设计产品。
