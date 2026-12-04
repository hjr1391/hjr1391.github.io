# 景然在折腾 · Gary Makes (`hjr1391.github.io`)

> 黄景然（Gary）的个人主页：边缘 AI SoC 芯片市场经理 · 另一种解 / 第二引擎发起人 · 复杂性科学硕士。
>
> **Live Site (HTTPS):** https://hjr1391.github.io/
> **Another Solution Lab:** https://github.com/another-solution-lab

## 站点构成

- **交互式 3D 微缩造物书房**（Three.js WebGL）：支持午后 / 深夜 / 微雨三态光影切换、8 个可点击桌面摆件与联动抽屉（含实时 32×32 LED 点阵遥控与自组织涡旋涌现沙盒）。
- **主业与成长档案**：国产 RISC-V 边缘 AI SoC（EA6530 / TopsBot）0→1 商业闭环、跨界时间线、1,180+ 篇编号日记年度演进、得到自动递增学习天数与 B 面热爱。
- **博客手记（8 篇）**：涵盖系统工程科研初心、六年日记复盘、「另一种解 × 第二引擎」创立故事、边缘芯片与个人造物实战。
- **个人开源作品墙**：多图切换画廊 + 全屏灯箱预览 + GitHub 源码 & 实时 Star 数联动 + HTTPS 在线可玩演示。

## 本地开发与构建

```bash
npm install
npm run build   # 使用 esbuild 打包 src/main.js -> assets/bundle.js
```

## GitHub Actions 自动部署

每次推送到 `main` 分支，`.github/workflows/deploy.yml` 会自动执行 `npm ci && npm run build`，仅将 `index.html`、`assets/` 与 `.nojekyll` 打包发布到 GitHub Pages（HTTPS）。

### 后续绑定自定义域名

买好域名后只需两步：
1. 在本仓库根目录新建 `CNAME` 文件，写入你的域名（如 `garymakes.com`）并推送；
2. 在域名 DNS 配置 4 条 GitHub Pages `A` 记录（`185.199.108.153` ~ `185.199.111.153`）或 `CNAME -> hjr1391.github.io`，在仓库 Settings → Pages 中勾选 **Enforce HTTPS** 即可自动签发证书。
