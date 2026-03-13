# 智能天气应用 Demo

一款美观易用的天气应用，支持全球城市天气查询、定位和AI天气建议。

## 功能特性

- 🌍 **全球城市天气查询** - 支持搜索全球主要城市
- 📍 **定位服务** - 自动获取当前位置天气
- 🤖 **AI天气建议** - 基于天气状况的智能生活建议
- 🎨 **动态主题** - 根据天气状况自动切换配色
- ⏰ **24小时预报** - 小时级天气预报
- 📅 **7天预报** - 周天气预报
- 📜 **搜索历史** - 记录搜索过的城市，快速再次查看
- ✨ **流畅动画** - 使用 Framer Motion 的精美动效
- 🆓 **免费API** - 使用 Open-Meteo 免费天气数据，无需 API Key
- 📱 **PWA 支持** - 可安装到手机主屏幕，像原生 App 一样使用

## 技术栈

- **React 19** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **Framer Motion** - 动画库
- **Lucide React** - 图标库
- **Axios** - HTTP 客户端
- **Open-Meteo API** - 天气数据源（免费无Key）
- **PWA** - 渐进式 Web 应用

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 运行。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产构建

```bash
npm run preview
```

预览构建后的应用效果。

## 手机安装使用（PWA）

本应用支持 PWA（渐进式 Web 应用），可以像原生 App 一样安装到手机主屏幕：

### iPhone / iOS

1. 用 Safari 浏览器访问部署后的网址
2. 点击分享按钮（底部中间的方框带箭头图标）
3. 向下滑动，点击"添加到主屏幕"
4. 点击"添加"，应用就会出现在主屏幕上

### Android

1. 用 Chrome 浏览器访问部署后的网址
2. 点击菜单（右上角三个点）
3. 点击"安装应用"或"添加到主屏幕"
4. 按照提示完成安装

## 分享给他人使用

### 方式一：部署到云平台（推荐）

**部署到 Vercel（最简单）：**

1. 将代码推送到 GitHub 仓库
2. 访问 [vercel.com](https://vercel.com) 并登录
3. 点击 "New Project"，选择你的 GitHub 仓库
4. 点击 "Deploy"，等待约 1 分钟
5. 获得访问链接，分享给任何人！

**部署到 Netlify：**

1. 将代码推送到 GitHub 仓库
2. 访问 [netlify.com](https://netlify.com) 并登录
3. 点击 "Add new site" → "Import an existing project"
4. 选择你的 GitHub 仓库，点击 "Deploy site"

### 方式二：分享源代码

1. 将整个项目文件夹压缩
2. 分享给其他人
3. 对方解压后运行：
   ```bash
   npm install
   npm run dev
   ```

### 方式三：分享构建后的文件

1. 运行 `npm run build` 生成 `dist` 文件夹
2. 将 `dist` 文件夹压缩分享
3. 对方可以使用任何静态服务器运行：
   ```bash
   # 使用 Python
   cd dist && python -m http.server 8080

   # 使用 Node (http-server)
   npm install -g http-server
   cd dist && http-server -p 8080
   ```

## 数据源

本应用使用 [Open-Meteo](https://open-meteo.com/) 提供的免费天气API，无需注册或API Key即可使用。

- 实时天气数据
- 24小时逐小时预报
- 7天逐日预报
- 全球城市搜索

## 项目结构

```
src/
├── components/          # React 组件
│   ├── WeatherCard.tsx      # 主天气卡片
│   ├── HourlyForecast.tsx   # 24小时预报
│   ├── DailyForecast.tsx    # 7天预报
│   ├── WeatherSuggestion.tsx # AI建议
│   ├── SearchModal.tsx       # 搜索弹窗
│   └── WeatherIcon.tsx       # 天气图标
├── services/            # API 服务
│   ├── weatherApi.ts         # Open-Meteo API
│   └── suggestionEngine.ts   # AI建议规则引擎
├── types/               # TypeScript 类型
│   └── weather.ts
├── hooks/               # 自定义 Hooks
│   ├── useWeather.ts         # 天气数据管理
│   └── useSearchHistory.ts   # 搜索历史管理
├── utils/               # 工具函数
│   └── weatherTheme.ts
├── App.tsx
└── main.tsx
```

## 许可证

MIT
