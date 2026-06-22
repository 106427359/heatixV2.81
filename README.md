# HEATIX 首页 V2.3

本版基于 V2.2 制作：

- 所有原文字图片占位均替换为可直接替换的示意图片。
- 图片路径均保留在 HTML 注释旁，后期替换 `src` 或对应图片文件即可。
- 第二屏已改为 S63 GLB 模型展示预留区，当前使用 S63 图片作为备用展示。
- 后续 GLB 建议放入：`assets/models/s63.glb`。
- 首屏视频路径：`assets/videos/hero-video.mp4`。

运行方式：PyCharm 打开本文件夹，右键 `index.html` → Open in Browser。


## S63 GLB 模型加载说明

请将你的模型文件命名为 `s63.glb`，放入：

```text
assets/models/s63.glb
```

重要：不要直接双击 `index.html` 用 `file://` 打开。GLB 模型需要通过本地服务器加载。

推荐方式：

```bash
python -m http.server 3000
```

然后浏览器访问：

```text
http://localhost:3000/index.html
```

PyCharm 也可以使用右键 `Open in Browser`，但要确认地址栏是 `http://localhost...`，不是 `file:///...`。


## V2.9 GLB 加载修复

请把模型文件放到：

```text
assets/models/s63.glb
```

然后在项目根目录启动本地服务器：

```bash
python -m http.server 8000
```

浏览器访问：

```text
http://localhost:8000
```

不要双击 index.html，用 file:// 打开会导致 GLB 无法加载。


## V2.10 修改说明

- 未改动开屏动画与 LOGO。
- 删除第二屏 S63 3D 展示区。
- 删除首屏“查看S63交互演示”按钮，保留“了解产品 / 获取方案”。
- 底部联系方式改为微信、QQ、邮箱图标，鼠标悬停微信/QQ显示二维码。
- 表单已接入真实后端接口 `/api/contact`，后端代码在 `server/`。
- 阿里云部署步骤见 `DEPLOY_ALIYUN.md`。

## V2.28
- 优化首页第二屏产品大类展示：缩小产品图片视觉占比，调整图文比例、间距与阴影层次，让版面更轻、更高级。

## V2.31
- 去除首页第二屏"产品矩阵"顶部标题，保持卡片位置不变（visibility:hidden 占位）。
- 恢复导航栏下拉框中「解决方案」栏目的行业图片背景（mega-mini-grid 去除 white bg 覆盖）。
- 为「服务」下拉栏目添加服务场景图片背景。
- 重构首页全流程服务屏：
  - 主标题"全流程服务"移至左上角。
  - 售前/售中/售后改为左侧标签 + 右侧卡片横排布局，类似第二屏产品展示风格。
  - 滚动入场动画：左侧阶段标签从左淡入，右侧卡片从右淡入。
  - 卡片图片尺寸缩小，与首页其他卡片比例协调。
- 第二屏产品展示区新增背景图片（pexels-diva-30676751，assets/images/bg-eco-divine.jpg）：
  - 全屏 cover + center 填充，上方叠加 white 72% 柔光层 + 3px 模糊。
  - 流体极光动画透明度降至 .18，作为背景图片上的微动态点缀。
  - 产品卡片不透明度从 .12 提升至 .84，边框改为深色微边，确保背景之上文字清晰可读。

## V2.32
- 修复第二屏左侧大字比 BG5 预览页大的根因：全局 `.section h2`（特异性 0,1,1）覆盖了 `.eco-heading`（特异性 0,1,0）。
- 将 `.eco-heading` 改为 `.section .eco-heading`（特异性 0,2,0），使 BG5 预设的 `clamp(36px, 3.8vw, 60px)` 字体实际生效。
- 同步更新两处响应式断点（1024px / 620px）中的 `.eco-heading` 选择器。

## V2.33
- 第二屏高度从 `100vh` 扩展为 `calc(100vh + 380px)`（约 10 厘米）。
- 仅修改主 `.eco-products` 块：`height: auto; min-height: calc(100vh + 380px)`。
- 卡片位置、字体、交互（GSAP ScrollTrigger / rAF lerp / pin）、V2.30 覆盖块全部不动。

## V2.41
- 第二屏四张产品大类卡片改为毛玻璃效果
  - 背景不透明度从 .84 降至 .32，使底部背景图片和流体光效透出
  - 模糊从 18px 增强至 24px，并增加 saturate(1.25) 保持色彩饱满
  - 边框改为半透明白色，模拟玻璃边缘高光
  - 增加 inset 上边框阴影，营造玻璃受光感
  - ::before 伪元素实现顶部线性渐变高光
  - hover 时背景微升至 .40，阴影加深，悬浮感更强

