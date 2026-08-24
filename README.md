# 丁后栋 · 个人作品集（原生单页网站）

> 暑期自主学习 · 任务一：**原生静态个人作品集单页网站**
>
> 技术栈仅用原生 `HTML + CSS + JavaScript`，无任何前端框架、无后端依赖。

---

## 一、项目简介

这是一个完全由原生代码实现的个人作品集单页网站，包含导航栏、个人简介、获奖情况、作业归档、留言板、页脚等板块，并融入校徽形象；支持亮色 / 暗黑两种主题，页面全部响应式适配（手机端可正常浏览）。

---

## 二、技术栈

| 类型 | 技术 | 说明 |
| ---- | ---- | ---- |
| 结构 | HTML5 | 语义化标签（header/section/footer） |
| 样式 | CSS3 | Flex / Grid 布局 + CSS 变量主题切换 |
| 交互 | 原生 JavaScript | 无框架，仅使用 DOM API |

---

## 三、目录结构

```
portfolio/
├── index.html          # 页面结构（导航/简介/获奖/归档/留言/页脚）
├── style.css           # 样式（主题变量、布局、动效、响应式）
├── script.js           # 交互脚本（暗黑模式、留言板、复制邮箱等）
├── assets/
│   ├── logo.png        # 北京印刷学院校徽（头像卡片）
│   └── logo-small.png  # 校徽小图标（导航栏 / 页脚）
├── screenshot.png      # 运行截图（亮色整页）
├── screenshot-dark.png # 运行截图（暗黑整页）
├── screenshot.gif      # 运行截图（暗黑切换动态演示）
└── README.md           # 本说明文档
```

---

## 四、运行方式

本项目为纯静态网页，**无需安装任何依赖、无需启动服务**，两种打开方式任选：

1. **直接双击** `index.html`，用浏览器打开即可。
2. 在 VS Code 中右键 `index.html` → 选择「Open with Live Server」（需安装 Live Server 插件），体验更佳。

---

## 五、页面四大基础区块

| 区块 | 对应 section | 内容 |
| ---- | ------------ | ---- |
| ① 导航栏 | `<header class="navbar">` | Logo、锚点菜单、暗黑模式按钮、移动端汉堡菜单 |
| ② 个人简介 | `<section class="hero">` + 关于我 | 姓名、身份、技能标签、头像卡片 |
| ③ 作业归档 | `<section class="works">` | 项目卡片网格（hover 动效） |
| ④ 页脚 | `<footer>` | 校徽 + 版权信息 + 回到顶部 |

> 除上述四大基础区块外，还额外实现了「关于我」「获奖情况」「留言板」三个板块作为加分项。

---

## 六、实现的交互功能（自选 5 项，超过底线 3 项）

| # | 交互 | 实现方式 | 对应代码位置 |
| - | ---- | -------- | ------------ |
| 1 | 🌙 暗黑模式切换 | 点击按钮切换 `data-theme`，并用 `localStorage` 记住选择 | `script.js` → `initTheme()` |
| 2 | 📧 按钮文字切换 | 「复制邮箱」按钮点击后文字变为「✅ 已复制」，2 秒后还原 | `script.js` → `initEmailBtn()` |
| 3 | 💬 简易留言输入框 | 表单提交后立即渲染到留言列表（含时间戳、防 XSS） | `script.js` → `initMessage()` |
| 4 | 🧭 平滑滚动 + 锚点跳转 | CSS `scroll-behavior` + JS 处理吸顶导航偏移 | `script.js` → `initSmoothScroll()` |
| 5 | 🃏 卡片 hover 动效 | 作业卡片悬停上浮 + 放大 + 阴影加深 | `style.css` → `.work-card:hover` |

---

## 七、验收底线对照

- ✅ 技术栈仅限原生 HTML + CSS + 极简原生 JS，无框架、无后端
- ✅ 必备四大基础区块：导航栏 / 个人简介 / 作业归档 / 页脚
- ✅ 自选 3 项交互（实际实现 5 项）
- ✅ 加分项：校徽形象、获奖情况板块、CSS 渐变光斑背景、主题记忆、响应式适配
- ✅ README 使用 Markdown 编写，排版清晰、内容完整

---

## 八、个性化定制说明

以下内容可按需替换成自己的真实信息（直接编辑 `index.html` / `script.js` 即可）：

- **姓名 / 学校 / 专业**：`index.html` 中 `hero` 区块内的文字。
- **邮箱**：`script.js` 顶部 `CONTACT_EMAIL` 常量（当前为 `1649435028@qq.com`）。
- **作业归档项目**：`index.html` 中 `works-grid` 里的 4 张 `.work-card` 卡片，可增删、改文案与封面 emoji / 渐变色。
- **主题配色**：`style.css` 顶部 `:root`（亮色）与 `[data-theme="dark"]`（暗色）中的 CSS 变量。

---

## 九、参考学习路线

HTML 标签基础 → Flex 弹性布局 → CSS 页面美化 → DOM 极简 JS 交互 → 页面整合 + 编写 README（本项目即按此路线完成）。
