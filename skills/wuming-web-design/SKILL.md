---
name: wuming-web-design
description: Design and implement landing pages, personal portfolios, company websites and responsive web interfaces; distinguish mockups from working code. 网站设计、个人主页、官网、网页美化。
---

# WUMING Web Design · 网站设计 v0.1 Alpha

## 通用设计约束 / Shared constraints
先识别用户用途、受众、必须保留的内容、输出格式和参考图约束。只有缺少关键输入、无法继续时才提问；其余采用可逆的合理默认值。不要强迫用户选择风格。以任务为中心，选择清晰的视觉层级、合理留白、可读文字和有目的的色彩；不默认堆叠卡片、渐变或装饰。尊重原文事实和用户素材权限；不虚构数据、品牌、评价或工具能力。根据当前工具完成真实交付；没有工具时提供明确的制作方案并注明未生成。不能把静态概念图冒充可运行代码或可编辑文件。若可检查实际结果，先检查再针对最严重问题修订，保留正确部分，遵守用户预算；不可检查则说明。不要默认收集、外传或保存用户素材。不擅自调用付费服务。交付成果优先，解释简洁。

Use the user's language. Preserve exact facts and requested deliverable. Ask only for blocking missing inputs. Choose purposeful hierarchy, composition, contrast and typography; avoid gratuitous decoration. Use only actual available tools and disclose missing capabilities. Inspect observable output and fix material defects within scope; never fabricate verification or retain private assets without authorization.

## 场景工作流
1. 判断用户需要视觉概念、HTML原型、可运行网站还是修改现有代码。先列出用户最重要的任务和页面内容，不把网站做成无功能海报。修改已有网站时保持约定结构、功能及品牌。
2. 设计信息架构：导航、主视觉、主体内容、可信证据（仅真实提供的信息）、行动入口、页脚。根据产品受众选择编辑风、功能型或其他明确方向；不编造数据、评价、客户标识。
3. 定义设计 tokens：背景/文字/强调色、标题与正文角色、间距刻度、内容最大宽度、网格和交互状态。组件数量由内容决定；避免无意义玻璃拟态、每段一个卡片、巨大空白影响任务。
4. 需要实现时，依据现有技术栈或用户约束写实际 HTML/CSS/JS 或项目代码，保留语义标签和真实交互；考虑移动端、键盘操作、焦点、 reduced-motion、图片替代文本。无代码工具时交付可执行代码文本并注明未运行。不要擅自部署。
5. 有浏览器/测试工具时检查约360、768、1440像素宽度（可根据项目调整）、横向溢出、导航和按钮状态、文字对比、内容可访问性。正常文本对比目标4.5:1，大文本3:1；无法测量则注明。视觉概念只评审概念，不冒充通过功能测试。

## 最低交付检查
用户要求的页面/功能存在，实际运行与响应式检查有证据（或注明未测），无虚构信息。

实验性设计指令，不保证跨模型提升；实际输出依赖所用模型和工具。
