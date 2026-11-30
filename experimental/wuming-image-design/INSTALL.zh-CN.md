# WUMING Image Design：安装与第一次试用

版本 `0.3.0-experimental`，本次为自用试用包。选一种适合你的工具的安装方式即可；可选 Python 脚本不影响纯文字使用。实际生图还需该工具已有的图片能力与可用额度，本 Skill 不会自行购买或配置付费服务。

## 支持 Skills 的 AI 工具

导入整个 ZIP 或整个 `wuming-image-design/` 文件夹，保留 `references/`、`scripts/` 等子目录。只复制入口 `SKILL.md` 会丢失专业知识。不要把仓库总 ZIP 当作本 Skill 安装包。

| 工具 | 按官方文档安装 | 第一次调用 |
|---|---|---|
| WorkBuddy 桌面端 | 专家·技能·连接器 → 技能 → 添加技能 → 上传技能，选择本次 Skill ZIP，检查已安装并启用 | 在对话中明确说“使用 WUMING Image Design …” |
| Claude Code | 解压后把完整文件夹放到项目 `.claude/skills/wuming-image-design/`，或个人 `~/.claude/skills/wuming-image-design/` | `/wuming-image-design` 后写需求 |
| Cursor | 解压后把完整文件夹放到项目 `.cursor/skills/wuming-image-design/` | 在 Agent 对话输入 `/`，搜索并选择技能，再写需求 |
| 其他目录式宿主 | 按该工具文档放到其 Skills 目录；有些宿主读取 `.agents/skills/wuming-image-design/` | 使用该工具支持的技能选择方式，或明确要求读取并执行 Skill |

路径中的项目指你在目标 AI 中打开的工作目录。最终结构应是 `…/skills/wuming-image-design/SKILL.md`，避免套成两层同名文件夹。已有同名旧版本时先保留备份，再按工具的替换流程操作，不要同时启用两个版本。

以上入口根据 2026-12-01 核对的官方文档编写，尚未在 WorkBuddy、Claude Code 或 Cursor 中实际运行本包。若当前界面不同，以目标工具的文档和实际能力为准：

- [WorkBuddy 技能](https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market)
- [Claude Code Skills](https://code.claude.com/docs/en/skills)
- [Cursor Skills](https://cursor.com/docs/skills)

## 普通聊天工具，或无法安装 Skills

优先上传本次配套的 `WUMING-Image-Design-0.3.0-trial.md`。它合并了入口与完整 Markdown 专业知识，方便不能读取文件夹的工具使用；不含可执行脚本，也不等同于原生 Skill 安装。支持文件的窗口上传该文件，不支持文件但允许长文本的窗口可粘贴全文。只需简短入口时可改用 [中文通用 Prompt](PROMPT.zh-CN.md) 或 [English Prompt](PROMPT.en.md)，这两份简版不包含完整知识库。

附上文件后发送：

```text
请读取附件中的 WUMING Image Design，并用其中的方法处理接下来的图片需求。
按任务选择知识，不要只总结附件。先交付我要求的图片或可复制提示词。
没有实际生图能力就给提示词；没读到文件或看不到图片就明确说明。
仅使用现有已授权额度，不购买服务、不新增付费调用。
我的需求：生成一张东方水墨山水，横版，松树、江水、远山云雾，右上留白，不要文字。
```

若工具不能读取附件，使用简版 Prompt；不要把它没有读到的知识说成已加载。单文件较长，实际能否完整读取取决于目标工具的上下文和附件能力。

## 先试提示词，再按需试出图

安装后先用下面这一条检查文字能力，暂不消耗生图额度：

```text
使用 WUMING Image Design，只给可复制的中文生图提示词：
一个白色无品牌耳机盒，搭配恰好两只白色耳机，商品摄影，保持白色材质，
不要文字，不要额外配件。请再简要说明读取了哪些知识、作了哪三项关键设计选择。
```

观察是否明确数量、白色轮廓分离和真实接触阴影，是否说明参考知识，而非只堆砌“高级、8K”。知识引用应与实际读取一致；单文件模式说章节名即可，不要声称读取了本地文件。

随后可从 [四类试用需求](examples/BRIEFS.md) 任选一条，要求直接出图。每次只要一张，避免把第一次试用扩成多方案。编辑照片需要附原图；人物和商品保真需要实际对照，不能仅凭提示词保证。

如想比较是否有帮助，在两个新会话中使用相同需求：一个直接生成，一个启用本 Skill。保持同一生图模型、比例和张数，保留失败结果。模型和费用无法核验时仍可做个人体验，但不算正式效果对照。

## 反馈与停用

把以下信息连同实际作品或原始提示词发回当前研发对话即可，不需要上传到第三方反馈平台：AI 工具及可见模型、使用完整包还是单文件、原始需求、实际结果、是否读到知识、最不满意的一点。没有图片也可反馈提示词。不得仅凭工具自评分数判定有效。

停用时在目标工具关闭或卸载本 Skill；目录安装则移走本次 `wuming-image-design/` 文件夹。它没有常驻进程、数据库或必装服务。其他模型兼容性、自动触发与视觉提升仍待真实试用验证。
