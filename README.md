<p align="center">
  <img src="docs/assets/wuming-image-design.svg" alt="WUMING Image Design · 图片艺术指导 Skill" width="100%">
</p>

<p align="center">
  用一句话描述想画什么，让 AI 按需组织构图、色彩、光影与表现技法。
</p>

<p align="center">
  <a href="packages/trial/wuming-image-design-0.3.0-experimental-trial.zip?raw=1"><strong>下载 Skill</strong></a>
  &nbsp; · &nbsp;
  <a href="experimental/wuming-image-design/INSTALL.zh-CN.md">安装使用</a>
  &nbsp; · &nbsp;
  <a href="packages/trial/WUMING-Image-Design-0.3.0-trial.md">单文件知识版</a>
</p>

---

## 先试一张图

安装完整 Skill 后，直接告诉 AI：

```text
使用 WUMING Image Design，生成一张东方水墨山水：
横版，松树、江水、远山云雾，右上留白，无文字，只要一张。
```

想了解它怎样作设计选择，可以再加一句：**“简要说明实际使用了哪些专业知识和关键设计选择。”**

实际出图使用目标工具已有的生图能力；没有生图工具时，交付可复制提示词。

## 选择你的入口

| 使用方式 | 从这里开始 |
|---|---|
| 支持 Skills 的 AI 工具 | [下载完整 ZIP](packages/trial/wuming-image-design-0.3.0-experimental-trial.zip?raw=1)，按[安装教程](experimental/wuming-image-design/INSTALL.zh-CN.md)导入或解压 |
| 能读附件的普通聊天工具 | 上传[单文件知识版](packages/trial/WUMING-Image-Design-0.3.0-trial.md)，要求按其中的方法处理需求 |
| 先体验提示词 | 复制[中文 Prompt](experimental/wuming-image-design/PROMPT.zh-CN.md) 或 [English Prompt](experimental/wuming-image-design/PROMPT.en.md)，追加自己的需求 |

单文件知识版保留文字知识，不含可执行脚本；简版 Prompt 适合快速体验。两者与完整 Skill 安装分别记录。

## 从需求到画面

**理解意图 → 按需读取专业知识 → 形成视觉方案 → 适配实际工具 → 观察与定向修正**

优先深化山水、人像、动漫角色和商品摄影；同时保留动物、建筑空间、美食、创意艺术及图片编辑知识。主体、艺术风格、表现技法和用途分别考虑，八种乌明艺术方向按需选用。

你可以直接查看[艺术指导方法](experimental/wuming-image-design/references/ART_DIRECTOR.md)、[主体与方向索引](experimental/wuming-image-design/references/ART_DIRECTION.md)和[图片评审方法](experimental/wuming-image-design/references/CRITIQUE.md)，或从[试用需求](experimental/wuming-image-design/examples/BRIEFS.md)中选一条开始。

## 试用状态

当前提供 **v0.3 实验试用包**。已完成独立打包、项目内安装核对、规范校验和软件测试；其他 AI 工具的实际运行、自动触发与图片效果仍待试用验证。

试用时保留 **工具与可见模型、原始需求、生成图或实际提示词、最想改的一点**，便于按真实问题调整。

<details>
<summary>查看工程记录与版本说明</summary>

16 项候选软件测试与 19 项评测工具回归通过。[实际命令与结果](benchmarks/image-studio/v03-engineering/trial-checks.log) · [包与安装核对](benchmarks/image-studio/v03-engineering/trial-install.json) · [完整研发记录](docs/V03_IMPLEMENTATION.md)

正式 v0.2 与历史设计 Skill 保留，本轮集中推进 Image Design。当前没有正式图片对照结果，不作视觉提升或跨平台兼容性承诺。试用包供项目所有者自用验证；公开发布、上架及授权另行确认。

</details>
