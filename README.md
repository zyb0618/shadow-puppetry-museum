<div align="center">

<img src="./assets/hero-banner.jpg" alt="光影千年 · AI 皮影非遗数字体验馆 — Shadow Puppetry Digital Museum" width="100%" />

# 🏮 光影千年 · AI 皮影非遗数字体验馆
### Shadow Puppetry Interactive Digital Museum

**东方非遗美学 × React 19 / TypeScript × AIGC 影像交互体验馆 · 作品入展 WAIC 世界人工智能大会**

<p>
  <a href="https://zyb0618.github.io/shadow-puppetry-museum/">
    <img src="https://img.shields.io/badge/Live_Demo-GitHub_Pages-110D0A?style=for-the-badge&logo=githubpages&logoColor=F4A236" alt="Live Demo" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/WAIC-Exhibited-C8372D?style=for-the-badge" alt="WAIC Exhibited" />
</p>

> 「一口道尽千古事，双手对舞百万兵。」
> 用现代交互网页与 AIGC 视觉语言，让流传两千余年的中国皮影艺术在数字屏幕上重新显影。

</div>

---

## 01 · 项目简介 / Overview

**《光影千年 · AI 皮影非遗数字体验馆》** 是一座围绕中国国家级非物质文化遗产「皮影戏」打造的沉浸式交互数字展馆。项目由 **赵艺博（Yibo Zhao）** 主创，从历史考据、AIGC 视觉与短片制作到前端交互架构独立完成，同名非遗皮影作品从全国 **7726 件**参赛作品中脱颖而出，入选「AI 遇见非遗」全国研学营并亮相 **WAIC 世界人工智能大会**。

- **在线体验（GitHub Pages）**：https://zyb0618.github.io/shadow-puppetry-museum/
- **同名 AIGC 皮影短片《帧间记忆》**：[在新片场观看 ↗](https://www.xinpianchang.com/a13672812)

---

## 02 · 展馆模块与交互亮点 / Exhibition & Features

| 模块 / Module | 核心体验 / Highlights |
| :--- | :--- |
| **帷幕开场 (`IntroCurtain`)** | 还原传统戏台拉开帷幕的仪式感入场动效，自然过渡至主展厅 |
| **交互式皮影人偶 (`InteractivePuppet`)** | 支持鼠标/光影联动的动态皮影人偶展示，搭配 `Spotlight` 幕布聚光灯与 `EmberCanvas` 暖金灯火余烬粒子 |
| **十大非遗数字展厅** | 完整涵盖 `Hero`、缘起导言（`Intro`）、展馆导览（`Contents`）、千年流变（`History`）、雕镂工艺（`Craft`）、生旦净丑角色（`Roles`）、南北流派（`Schools`）、幕后演绎（`Performance`）、AIGC 影像展映（`VideoShowcase`）与当代传承（`Legacy`） |
| **独立专题详情页 (`Detail`)** | 基于 `useHashRoute` 实现零后端静态路由，支持深度图文考据查阅，完美适配 GitHub Pages 静态托管 |

### 视觉素材预览 / Visual Preview

<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="./public/images/hero-puppet.png" alt="皮影主视觉" height="170" /><br />
      <sub><b>皮影主角交互</b></sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./public/images/craft.png" alt="雕镂工艺" height="170" /><br />
      <sub><b>传统雕镂工艺</b></sub>
    </td>
    <td width="33.3%" align="center">
      <img src="./public/images/performance.png" alt="幕后演绎" height="170" /><br />
      <sub><b>幕后光影演绎</b></sub>
    </td>
  </tr>
</table>

---

## 03 · 技术栈与目录结构 / Tech Stack & Structure

- **前端框架**：React 19 · TypeScript 5.9 · Vite 7
- **样式与组件**：Tailwind CSS 3.4 · Radix UI / shadcn/ui · Lucide Icons
- **字体排版**：`Ma Shan Zheng`（马善政毛笔楷书）· `Noto Serif SC`（思源宋体）

```text
shadow-puppetry-museum/
├── index.html                  # 入口 HTML 与中式衬线/书法字体引入
├── vite.config.ts              # Vite 7 构建配置（base: './' 适配静态托管）
├── public/
│   └── images/                 # 皮影角色、雕镂工艺、帷幕与主视觉高清素材
├── src/
│   ├── components/             # 帷幕、交互皮影、聚光灯、余烬粒子、导航与 UI 组件
│   ├── sections/               # 10 大非遗主题展厅页面区块
│   ├── pages/Detail.tsx        # 非遗考据专题详情页
│   ├── data/details.ts         # 展馆结构化图文数据
│   └── hooks/                  # Hash 路由、鼠标位置追踪与响应式 Hooks
└── package.json
```

---

## 04 · 本地运行 / Local Development

```bash
# 1. 克隆仓库并安装依赖
git clone https://github.com/zyb0618/shadow-puppetry-museum.git
cd shadow-puppetry-museum
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 类型检查与生产构建
npm run build
```

---

<div align="center">
  <sub>Made by <a href="https://github.com/zyb0618">Yibo Zhao (赵艺博)</a> · MIT License</sub>
</div>
