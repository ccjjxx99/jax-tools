# JAX Tools · Cloudflare Pages 部署

本项目基于 MIT 许可的 OmniTools（https://github.com/iib0011/omni-tools），保留全部原版工具与 LICENSE。文件处理在浏览器中进行，不需要服务器或数据库。

## 1. Cloudflare Pages
- 在 Cloudflare Dashboard 中选择 Workers & Pages → Create → Pages → Connect to Git。
- 选择 `ccjjxx99/jax-tools`；生产分支 main，Framework preset: Vite (或 None)。
- Build command: `npm run build`；Build output directory: `dist`；Root directory: 留空。
- Node.js 版本设置为 22（`.node-version` 已提交），如需手动设置环境变量 `NODE_VERSION=22`。
- 点击 Deploy。Pages 构建时会运行 prebuild，自动准备本地 FFmpeg/Monaco 资源。
- 原项目的 GitHub Actions 包含上游发布任务，不需要开启；Cloudflare Git 连接即可自动部署。

## 2. 域名
- 在 Yunamo 将 jax.loc.cc 的 NS 设置为 Cloudflare Dashboard 为该域名分配的两个名称服务器，确保 Cloudflare 显示 Active。
- 在 Pages 项目中 Custom domains → Set up a custom domain → jax.loc.cc。按界面提示添加 DNS 记录并等待 HTTPS 生效。
- 确保无冲突的 A/AAAA/CNAME，且不设置登录墙；打开 https://jax.loc.cc/ 检查公网 HTTP 200、实际页面和 Yunamo 健康检查。中国大陆连通性以实际拨测结果为准。

## 3. 本地
```sh
npm ci
npm run dev
npm run build
npm run serve
```
FFmpeg WASM 由锁定的 npm 依赖在构建时生成，分成小于 25 MiB 的片段，浏览器按需下载重组。Monaco 也使用站内资源；OCR、背景去除及部分图标仍可能请求第三方模型/资源，不上传用户文件。视频处理受设备内存和性能影响，建议使用现代桌面浏览器处理大文件。
