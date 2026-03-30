# AI教师数字人 - Next.js版本

基于Next.js重构的AI教师数字人应用，提供现代化的用户界面和更好的开发体验。

## ✨ 特性

- 🎤 **语音对话**: 支持语音提问和AI语音回答
- 💬 **文字交流**: 支持文字输入和智能回复
- 🤖 **数字人头像**: 可视化的AI教师形象，带有动画效果
- 🧠 **多AI引擎**: 支持百度千帆和Ollama本地模型
- 🎨 **现代UI**: 基于Tailwind CSS的精美界面
- 📱 **响应式设计**: 适配各种屏幕尺寸
- ⚡ **高性能**: Next.js 14 + React 18 + TypeScript

## 🚀 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- 后端AI服务器运行在 http://localhost:8010

### 安装依赖

```bash
cd ai-teacher-nextjs
npm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
npm run build
npm start
# 或
yarn build
yarn start
```

## 🛠️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **UI库**: React 18 + TypeScript
- **样式**: Tailwind CSS + CSS Modules
- **动画**: Framer Motion
- **图标**: Lucide React
- **状态管理**: React Hooks + Context
- **API通信**: Fetch API + 自定义API客户端

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/            # React组件
│   ├── Header.tsx         # 头部组件
│   ├── Avatar.tsx         # 数字人头像
│   ├── ChatArea.tsx       # 对话区域
│   ├── InputArea.tsx      # 输入区域
│   ├── QuickActions.tsx   # 快捷操作
│   └── SettingsModal.tsx  # 设置模态框
├── hooks/                 # 自定义Hooks
│   ├── useVoiceRecording.ts
│   ├── useSpeechSynthesis.ts
│   └── useAISettings.ts
├── lib/                   # 工具库
│   ├── api.ts            # API客户端
│   └── utils.ts          # 工具函数
└── types/                # TypeScript类型定义
    └── index.ts
```

## 🎯 核心功能

### 语音交互
- 点击麦克风按钮开始录音
- 自动语音识别转文字
- AI智能回答
- 文字转语音播放

### 文字交互
- 输入框支持文字提问
- 快捷提问按钮
- 实时对话显示
- 消息历史记录

### 设置管理
- AI服务提供商选择（百度千帆/Ollama）
- 语音参数调节（语速、音调、音量）
- 语音引擎选择
- 设置本地存储

## 🔧 配置说明

### API代理配置

在 `next.config.js` 中配置了API代理，将前端请求转发到后端服务器：

```javascript
async rewrites() {
  return [
    {
      source: '/api/:path*',
      destination: 'http://localhost:8010/:path*',
    },
  ];
}
```

### 环境变量

可以在 `.env.local` 文件中配置环境变量：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8010
```

## 🎨 样式定制

项目使用Tailwind CSS，可以在以下文件中定制样式：

- `tailwind.config.js`: Tailwind配置
- `src/app/globals.css`: 全局样式和组件样式
- 各组件文件中的className

## 📱 响应式设计

应用支持多种屏幕尺寸：

- 桌面端: 完整功能布局
- 平板端: 自适应布局
- 移动端: 优化的移动体验

## 🔍 开发调试

### 类型检查

```bash
npm run type-check
```

### 代码检查

```bash
npm run lint
```

## 🚀 部署

### Vercel部署

1. 推送代码到GitHub
2. 在Vercel中导入项目
3. 配置环境变量
4. 自动部署

### 自定义部署

```bash
npm run build
npm start
```

## 🤝 贡献

欢迎提交Issue和Pull Request来改进项目。

## 📄 许可证

MIT License
