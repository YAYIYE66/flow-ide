# Flow IDE - 工程AI助手

一个智能的项目管理和开发助手工具，帮助用户创建、规划和管理项目流程。

## ✨ 功能特性

### 🚀 智能项目创建
- **双弹窗交互流程**：从项目信息输入到AI思路展示的流畅体验
- **AI步骤生成**：根据项目名称和概述自动生成详细的开发步骤
- **实时聊天修改**：与AI对话，实时调整和优化项目规划

### 💬 智能对话系统
- **步骤级聊天**：针对每个开发步骤进行专门的AI对话
- **上下文理解**：AI理解当前步骤背景，提供精准建议
- **历史记录**：保存完整的对话历史，方便回顾

### 🎨 优雅的用户界面
- **响应式设计**：适配桌面端和移动端
- **流畅滑动**：支持内容区域的平滑滚动
- **现代化UI**：简洁美观的界面设计
- **深色主题**：护眼的深色配色方案

## 🏗️ 项目结构

```
flow-ide/
├── index.html      # 项目详情页（主工作界面）
├── start.html      # 项目创建页（首页）
├── style.css       # 全局样式文件
├── app.js          # 详情页逻辑
├── start.js        # 首页交互逻辑
├── plan.js         # 项目规划数据处理
└── README.md       # 项目说明文档
```

## 🚀 快速开始

### 1. 克隆项目
```bash
git clone https://github.com/your-username/flow-ide.git
cd flow-ide
```

### 2. 启动本地服务器
```bash
# 使用Python启动HTTP服务器
python -m http.server 5173

# 或使用Node.js的http-server
npx http-server -p 5173
```

### 3. 访问应用
打开浏览器访问：
- **首页**：http://localhost:5173/start.html
- **详情页**：http://localhost:5173/index.html

## 📖 使用指南

### 创建新项目
1. 访问首页，点击"新建项目"按钮
2. 在弹窗1中填写项目名称和概述
3. 点击右上角 ✓ 切换到AI思路展示窗口
4. 查看AI生成的项目步骤规划
5. 通过底部聊天框与AI互动，调整规划
6. 确认后进入详情页开始项目管理

### 项目管理
- **步骤导航**：左侧边栏显示所有项目步骤
- **当前步骤**：点击步骤卡片切换到对应内容
- **AI对话**：在聊天区域与AI讨论当前步骤
- **实时保存**：所有操作自动保存到本地存储

## 🛠️ 技术栈

- **前端**：原生HTML5 + CSS3 + JavaScript ES6+
- **样式**：CSS Grid + Flexbox 响应式布局
- **存储**：LocalStorage 本地数据持久化
- **服务器**：支持任何静态文件服务器

## 🎯 核心特性

### 智能交互流程
- 窗口1：项目基本信息输入
- 窗口2：AI生成思路展示 + 聊天修改
- 窗口3：详细项目管理界面

### 滚动体验优化
- 自定义滚动条样式
- 移动端触摸滚动支持
- 平滑滚动动画效果

### 数据持久化
- 项目信息本地存储
- 聊天历史记录保存
- 步骤进度状态管理

## 🤝 贡献指南

欢迎提交Issue和Pull Request来改进这个项目！

### 开发环境设置
1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个Pull Request

## 📄 许可证

这个项目使用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 联系方式

如果你有任何问题或建议，请通过以下方式联系：

- 项目Issues：[GitHub Issues](https://github.com/your-username/flow-ide/issues)
- 邮箱：developer@flowide.com

---

⭐ 如果这个项目对你有帮助，请给它一个星标！