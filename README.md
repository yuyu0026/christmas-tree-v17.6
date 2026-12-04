# 🎄 Christmas Tree · v17.6

一棵用发光粒子搭起来的交互式 3D 圣诞树：会转、会下雪、能挂自己的照片、能放圣诞歌、还能用手势控制。纯静态网页，双击 `index.html` 就能开，也可以直接托管到 GitHub Pages。

![version](https://img.shields.io/badge/version-v17.6-2ea44f) ![license](https://img.shields.io/badge/license-MIT-blue)

![preview](./preview.png)

## ✨ 效果

- **32000+ 发光粒子**组成树身，从树顶到裙边由深绿渐亮，带呼吸与闪烁
- **螺旋彩灯**沿树身缠绕 15 圈，红/金/青/粉多色随机明灭
- **装饰球与金色火花**点缀枝间，树顶一颗会轻轻脉动的星星
- **飘雪**：金银两色的雪粒在镜头前后缓慢下落，带轻微横向摆动
- **拍立得照片**自动挂在树上，正面朝向你，随镜头转动
- **镜头**：自动缓慢环绕，拖拽旋转、滚轮缩放、双击复位

## 🕹️ 三个玩法

### 1. 背景音乐

点底部 **🔔 背景音乐** 开始/暂停。没放自己的歌时，用 WebAudio 实时合成《Jingle Bells》（铃铛音色 + 低音进行，BPM 132），不加载任何外部音频文件，不受版权和网络限制。

想换成自己的歌，三种方式：

- 把音频放进 `music/` 目录，命名 `1.mp3`（也认 `1.m4a`、`1.ogg`、`1.wav`），页面打开时自动探测并作为默认曲目
- 点 **🎵 加音乐** 从本地选一个音频文件
- 直接把自己的歌**拖进页面**任意位置

有了自己的曲子后，**🔔 背景音乐** 按钮就切换成播放/暂停这首歌（自动循环，音量 0.8）；音频只在浏览器本地播放，不上传。

### 2. 手势控制

点 **🖐 手势控制**，允许摄像头后把手举到镜头前：

| 动作 | 效果 |
| --- | --- |
| 张开手掌 | 粒子散开，照片飞出绕圈 |
| 握拳 | 粒子聚拢回圣诞树 |
| 左右移动手 | 左右转视角 |
| 上下移动手 | 抬高/压低视角 |

左下角会出现 208px 的小窗，显示摄像头画面和手部骨架。**需要 https 或 localhost**（浏览器只在安全上下文里给摄像头权限），所以 GitHub Pages 上能用，直接双击本地文件不行。

### 3. 照片

三种方式往树上加：

- 把图片放进 `photos/` 目录，命名 `1.jpg`、`2.jpg`……页面加载时**自动探测并挂上**（默认自带 9 张，最多 24 张，连续 3 个编号缺失就停止）
- 点 **🖼 加照片** 从本地选图
- 直接把图片**拖进页面**任意位置

照片和小熊小猪共用一套布点逻辑：方位角等分 + 高度按跨步序列打散（看着随机，实际覆盖均匀），再自动避开玩偶，所以照片之间、照片和玩偶之间都不会叠在一起。新增照片后整套会重排一次。

照片在浏览器本地处理，不会上传到任何服务器。

### 4. 树上的小熊和小猪

树身上挂了 10 个 3D 玩偶（5 只小熊 + 5 只小猪），用球体拼的，沿树身一圈等分绕开、高低错落，挂在细绳上随树枝轻轻摇摆，跟着镜头转正面。散开时和小照片一起飞出去。

## ⌨️ 快捷键

- `空格`：散开 / 聚拢
- 拖拽旋转，滚轮缩放，双击复位

## 🚀 打开方式

直接双击 `index.html` 即可（three.js 已内置在 `assets/` 里，不依赖 CDN，断网也能跑）。

要用完整功能（自动挂照片 + 手势 + 摄像头）需要起一个本地服务器：

```bash
npx serve .
# 或
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 📁 结构

```
christmas-tree-v17.6/
├── index.html                  # 页面 + 全部渲染/手势/音乐逻辑
├── photos/                     # 要挂上树的照片，1.jpg、2.jpg…（自带 9 张）
│   ├── 1.jpg
│   ├── …
│   └── 9.jpg
├── music/                      # 可选：自己的背景音乐，1.mp3
└── assets/
    ├── three.js                # three.js r170（本地内置，普通脚本，挂到全局 THREE）
    ├── fonts/                  # Cinzel Decorative 标题字体（woff2，本地内置）
    │   ├── cinzel-decorative-700.woff2
    │   └── cinzel-decorative-900.woff2
    └── mediapipe/hands/        # 手势识别模型（MediaPipe Hands，本地内置约 17MB）
```

## 🌐 部署到 GitHub Pages

1. 新建仓库（例如 `christmas-tree-v17.6`），把整个目录推上去
2. 仓库 Settings → Pages → Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`
3. 等一两分钟，访问 `https://<你的用户名>.github.io/christmas-tree-v17.6/`

注意：`assets/mediapipe/hands/` 有 17MB 左右，单文件最大的是 `hands_solution_packed_assets.data`，没超过 GitHub 100MB 的单文件上限，普通仓库可以直接放。

## 🎛️ 想改点什么

都在 `index.html` 顶部的 `TREE` 常量里：

```js
const TREE = {
  height: 22,        // 树高
  radius: 9.0,       // 底部半径
  foliage: 32000,    // 粒子数量（配置低的机器可以调到 15000）
  lights: 620,       // 彩灯数量
  ornaments: 260,    // 装饰球数量
  turns: 15,         // 彩灯缠绕圈数
  sway: 0.45,        // 枝条下垂幅度
};
```

配色在 `buildFoliage()` 的 `deep / mid / tip / gold` 与 `buildLights()` 的 `palette` 里改；音乐旋律在 `MELODY` / `BASS` 数组里改（音高用 MIDI 号，第二个数字是拍数）。

## 📄 License

MIT。视觉思路参考开源项目 [moleculemmeng020425/christmas-tree](https://github.com/moleculemmeng020425/christmas-tree)（MIT），本版本用原生 three.js 重写为单文件静态页面，不依赖 React 与构建工具。

Merry Christmas 🎄✨