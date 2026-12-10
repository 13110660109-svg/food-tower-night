# GitHub Pages 发布

1. 将本目录的文件推送到 GitHub 仓库的 `main` 分支。
2. 进入仓库 **Settings → Pages**。
3. **Build and deployment** 中选择 **Deploy from a branch**。
4. 分支选择 `main`，目录选择 `/ (root)`，点击 **Save**。
5. 等待 GitHub Pages 部署完成，访问页面显示的线上地址。

根目录的 `.nojekyll` 会保留原始静态资源路径。所有资源均使用相对路径，支持 GitHub Pages 仓库子目录。

后续修改后推送到 `main`，GitHub Pages 会重新部署。

## 上线验证

- 打开带末尾 `/` 的线上网址，确认显示“美食塔 · 夜航”开始页。
- 开始游戏，检查图案完整显示，点击可进入收集口袋。
- 检查撤回、声音、图鉴及手机竖屏布局。
- 确认 `game.js`、两份 CSS、manifest 和图标图片都能加载。

GitHub Pages 不运行 `server.mjs`；该文件仅供本机试玩。
