# GreenTomato Website

一个现代化的企业官网，参考 www.gtomato.com 设计，采用 Glassmorphism 风格。

## 项目结构

```
greentomato-website/
├── index.html          # 主页面
├── css/
│   └── styles.css      # 样式文件
├── js/
│   └── main.js         # JavaScript 交互
└── README.md           # 说明文档
```

## 设计系统

### 颜色方案
- **主色**: #2563EB (数字靛蓝)
- **辅助色**: #3B82F6 (亮蓝)
- **强调色**: #F97316 (橙色 CTA)
- **背景**: #F8FAFC (浅灰白)
- **文字**: #1E293B (深灰)

### 字体
- **标题**: Poppins (Google Fonts)
- **正文**: Open Sans (Google Fonts)

### 设计风格
- **Glassmorphism**: 磨砂玻璃效果、背景模糊、分层深度
- **效果**: Backdrop blur (16px)、半透明边框、Z 轴深度

## 功能特性

### 响应式设计
- 移动端优先
- 断点：375px、768px、1024px、1440px
- 支持横屏模式

### 交互功能
- 导航栏滚动效果
- 移动端汉堡菜单
- 滚动动画 (Intersection Observer)
- 平滑锚点滚动
- 数字统计动画
- 服务卡片 3D 悬停效果
- 视差滚动效果

### 无障碍功能
- 跳过链接
- ARIA 标签
- 键盘导航支持
- 焦点状态可见
- 支持减少动画模式 (prefers-reduced-motion)
- 颜色对比度符合 WCAG 4.5:1

### 性能优化
- 图片懒加载 (loading="lazy")
- 防抖/节流函数
- CSS 动画使用 transform/opacity
- 第三方脚本异步加载

## 页面结构

1. **导航栏** - 固定顶部，滚动时变模糊背景
2. **Hero 区域** - 全屏欢迎区，带动画背景
3. **关于我们** - 公司介绍 + 统计数据
4. **服务列表** - 6 个服务卡片，3D 悬停效果
5. **Insights** - 文章/博客卡片
6. **招聘区域** - 深色背景团队展示
7. **CTA 区域** - 联系我们的行动号召
8. **页脚** - 链接、社交媒体、语言切换

## 本地开发

直接在浏览器中打开 `index.html` 即可预览。

或使用 Live Server：

```bash
# 使用 Python
cd greentomato-website
python3 -m http.server 8000

# 或使用 Node.js
npx serve .
```

然后访问 http://localhost:8000

## 浏览器支持

- Chrome (最新)
- Firefox (最新)
- Safari (最新)
- Edge (最新)
- 移动端 Safari/Chrome

## 自定义

### 修改颜色
编辑 `css/styles.css` 中的 CSS 变量：

```css
:root {
  --color-primary: #2563EB;
  --color-secondary: #059669;
  /* ... */
}
```

### 修改字体
在 `index.html` 头部更改 Google Fonts 链接，并在 CSS 中更新变量。

### 添加内容
直接编辑 `index.html`，复制现有模块结构即可。

## 设计原则

1. **内容优先** - 突出核心信息和 CTA
2. **视觉层次** - 通过大小、间距、对比度建立层次
3. **一致性** - 统一的间距 (8px 基准)、圆角、阴影
4. **可访问性** - WCAG AA 标准对比度、键盘导航
5. **性能** - 优化的动画、懒加载、最小重排

## 技术栈

- 纯 HTML5
- 原生 CSS3 (CSS 变量、Grid、Flexbox)
- 原生 JavaScript (ES6+)
- 无外部依赖

## 许可证

Copyright © 2026 Green Tomato Limited. All rights reserved.
