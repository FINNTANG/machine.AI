# Flexim - 创新技术解决方案网站

这是一个基于原Squarespace网站设计的现代化响应式网站项目，采用极简主义设计风格。

## 🎨 设计特色

- **极简主义风格**：白底黑字，简洁优雅
- **响应式设计**：完美适配桌面端和移动端
- **现代排版**：使用Playfair Display（serif）和Inter（sans-serif）字体
- **交互体验**：平滑动画和微交互效果
- **语义化HTML**：使用HTML5语义化标签

## ✨ 功能特性

### 导航功能
- 固定顶部导航栏
- 响应式汉堡菜单（移动端）
- 平滑滚动到页面锚点
- 导航栏滚动时阴影效果

### 预订系统
- 模态框预订表单
- 表单验证功能
- 键盘快捷键支持（ESC关闭）
- 点击外部区域关闭

### 响应式设计
- 桌面端：完整导航菜单
- 平板端：自适应布局
- 移动端：汉堡菜单，垂直堆叠布局

### 动画效果
- 页面元素淡入动画
- 悬停效果和过渡动画
- 滚动触发的交互动画

## 📁 项目结构

```
machine.AI/
├── index.html          # 主页面文件
├── style.css           # 样式文件
├── main.js            # JavaScript功能文件
└── README.md          # 项目说明文档
```

## 🚀 快速开始

1. **克隆或下载项目文件**
2. **在浏览器中打开 `index.html`**
3. **开始自定义开发**

## 🛠️ 技术栈

- **HTML5**：语义化标签结构
- **CSS3**：现代样式和动画
- **JavaScript ES6+**：交互功能和响应式导航
- **Google Fonts**：Playfair Display + Inter字体

## 📱 响应式断点

- **桌面端**：> 768px
- **平板端**：768px - 480px
- **移动端**：< 480px

## 🎯 主要组件

### 导航栏
- Logo：Flexim品牌标识
- 导航链接：Services、About、Contact
- 预订按钮：Book now

### 英雄区域
- 全屏背景图片
- 大标题文字覆盖
- 淡灰色半透明效果

### 内容区域
- 服务展示卡片
- 关于我们介绍
- 联系信息和CTA按钮

### 页脚
- 品牌信息
- 法律链接
- 版权声明

## 🔧 自定义开发

### 修改颜色主题
在 `style.css` 中修改CSS变量：
```css
:root {
    --primary-color: #000;
    --secondary-color: #333;
    --text-color: #000;
    --background-color: #fff;
}
```

### 添加新页面
1. 创建新的HTML文件
2. 复制导航栏结构
3. 添加页面特定内容
4. 更新导航链接

### 修改字体
在 `index.html` 中更新Google Fonts链接：
```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap" rel="stylesheet">
```

## 📋 待扩展功能

- [ ] 多语言支持
- [ ] 深色模式切换
- [ ] 更多页面模板
- [ ] 博客功能
- [ ] 用户认证系统
- [ ] 内容管理系统集成

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 邮箱：contact@flexim.com
- 网站：www.flexim.com

---

**注意**：这是一个演示项目，预订功能目前为模拟实现。在实际部署时，需要集成真实的后端服务和数据库。 