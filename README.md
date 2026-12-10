# 美食塔 · 夜航

黑白美食图案的叠塔三消网页游戏。点击露出的图案放进收集口袋，凑齐三个同款即可消除。支持电脑鼠标与手机触摸，包含图鉴、增效卡、行星与探照灯玩法。

## 本地运行

安装 Node.js 后，在项目目录运行：

```sh
node server.mjs
```

浏览器打开 `http://localhost:4173/`。

## 网页发布

本项目为原生 HTML、CSS 和 JavaScript，无需安装依赖或编译，也不依赖后端服务。GitHub Pages 发布目录为 `main` 分支根目录 `/`；详细步骤见 [DEPLOY.md](DEPLOY.md)。

在线游玩：**[美食塔 · 夜航](https://13110660109-svg.github.io/food-tower-night/)**。电脑与手机都可以直接访问，发布成功后无需保持本地服务器运行。

进度保存在当前浏览器的本地存储中。不同设备、浏览器及网址的进度互不共享。

此仓库仅包含网页运行资源，不包含历史备份、预览截图和 Godot 工程。

## 设计参考与许可

以下说明保留自原始游戏项目：

开场的黑暗氛围、像素星球、逐字叙事和噪声气泡转场的设计语言参考了 [盲行 / MangXing](https://atomgit.com/gcw_gvgAsUeY/mangxing-public)。该仓库 README 声明：GDScript、场景、着色器和 `init.lua` 使用 AGPL-3.0-only；原创美术、音效、音乐及文案使用 CC BY 4.0，署名 Jacat。仓库列出的部分第三方素材另有 CC0、CC BY 4.0 或 SIL OFL 1.1 许可。

本游戏独立编写了网页代码，没有复制该仓库的 GDScript、场景、着色器或美术/音频素材。行星的像素球体观感参考了该仓库使用的 CC0 像素行星着色器（Francisco Cidade / fcidade.com），转场的噪声溶解设计参考了 TransitionKit；网页端均为独立重写。若以后直接采用仓库内容，应依其对应许可证履行署名、源码和字体声明等要求。
