# study_fronted

一个基于 `React + Vite + Ant Design + Redux Toolkit + React Router` 的前端项目，包含：

- 商品展示与详情页面
- 用户登录与受保护路由
- 个人中心页（`/user/profile`、`/user/settings`）
- 动效与算法可视化页面

## 技术栈

- 构建工具：`Vite`
- UI：`Ant Design`
- 路由：`react-router-dom`
- 状态管理：`@reduxjs/toolkit` + `react-redux`
- 数据服务：`fetch` 封装 API + `@supabase/supabase-js`

## 目录结构（核心）

- `src/App.jsx`：应用壳层，主题配置、整体布局、路由渲染入口
- `src/routes/index.jsx`：路由配置表
- `src/pages/`：路由页面组件
- `src/components/`：可复用业务组件
- `src/Layout/`：页面布局组件（Header / Footer / UserLayout）
- `src/services/`：接口服务层（`api.js` / `supabase.js`）
- `src/store/`：Redux store 与业务 slice
- `src/hooks/`：复用逻辑 hooks

## 本地运行

安装依赖：

```powershell
npm install
```

启动开发环境：

```powershell
npm run dev
```

生产构建：

```powershell
npm run build
```

代码检查：

```powershell
npm run lint
```

## 环境变量

在项目根目录创建 `.env`，可参考 `.env.example`：

- `VITE_API_BASE_URL`：后端 API 根地址
- `VITE_SUPABASE_URL`：Supabase Project URL
- `VITE_SUPABASE_ANON_KEY`：Supabase anon key

> 注意：`VITE_` 前缀变量会暴露到前端构建产物，请勿放置服务端私钥。

## 架构约定（推荐）

- 页面层负责 UI 编排，避免直接散落网络请求。
- 服务层统一封装请求与错误处理。
- 状态层（store/slice）负责跨页面共享状态。
- 受保护页面统一通过 `ProtectedRoute` 处理跳转与权限门禁。
