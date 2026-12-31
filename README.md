# 灵感缪斯 · Design Muse

一个常驻 DeepSeek Harness 的设计创意灵感助手：把你的设计需求转成 **3 个差异明显的创意方向**，每个方向都包含洞察、概念故事、配色、设计语言、主标题、金句、延展文案与落地触点。

仓库：<https://github.com/design-muse-lab/dsh-design-muse>

## 安装

- 被 dsh-market / Discover 收录后，可在市场中搜索 **灵感缪斯 / Design Muse** 安装。
- 收录前可从 GitHub 源码安装。DSH Desktop 的 profile 为 `desktop`（Web 版换成 `web`）：

```powershell
dsh plugin --profile desktop add github:design-muse-lab/dsh-design-muse
```

## 在哪里使用

安装插件后，在 DSH 左侧导航点击 **灵感缪斯**（星芒图标）进入创作台；顶部可以切换到 **灵感档案**。

## 怎么用

1. 写下设计需求，可补充项目类型、目标人群、创意气质与关键词/限制。
2. 点击 **激发 3 个灵感**，或按 `Ctrl / ⌘ + Enter`。
3. 查看三个方向的洞察、概念、文案和视觉建议：
   - **换一批** / **再激发 3 个灵感**：避开本组的标题，生成新的角度。
   - **按此深化**：保留指定方向的洞察与核心隐喻，继续展开更具体的创意和文案。
   - **复制本卡** / **复制全部** / **导出 Markdown**：把结果带进提案或设计文件。
   - **收藏**：把整组灵感标记在「灵感档案」的“已收藏”里。
4. **灵感档案** 会自动记下每次生成：**收藏的组会一直保留**，未收藏的记录最多保留最近 30 组。它只写入当前浏览器的 `localStorage`，不会同步到其他浏览器或会话。若浏览器存储不可用或写满，界面会明确提示本次结果未能保存。

## 模型与数据

- 生成调用 DSH 当前配置的 **默认模型**（`agentDefaultModel` 的当前选择）；未设置时回退到第一个可用模型。
- 需求文本、补充设定与生成语言会发送到该模型。插件不保存这些数据到 Host 磁盘，也不上传其他文件。
- 每次结果必须包含 3 个方向；格式异常或数量不足时会自动提醒模型重试一次，仍不满足则报错。
- 两个 Host 路由都只允许本机同源的 owner 页面调用；非 owner、跨源或跨站请求会被拒绝。
- 浏览器 UI 使用 DSH 的主题变量与中英文界面，深浅主题自动跟随。
- 插件不会修改 Agent 预设、工具清单或会话日志。

## 开发与校验

```powershell
$node = 'C:\Users\lenovo\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin\node.exe'
& $node --check .\index.js
& $node --check .\client.js
& $node .\tests\validate.mjs
```

校验脚本覆盖：清单与 locale、图标、JSON 提取与归一化、同源/owner 安全边界、用假模型跑通完整生成路由、客户端静态契约。

## 文件

- `index.js` — Host 半部：默认模型选择、提示词、流式调用、JSON 清洗、`/plugins/dsh-design-muse/status` 与 `/generate` 路由
- `client.js` — 浏览器半部：`main` 创建台 + `sidebar.panellist` 导航入口、React 组件、主题样式、本机档案、复制与导出
- `icon.svg` — 插件列表图标
- `locale/zh.json`, `locale/en.json` — 插件标题与说明
- `tests/validate.mjs` — 可重复执行的校验脚本
- `LICENSE` — MIT 许可证
