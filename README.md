# Mini Task Workspace

React 18 + TypeScript + Vite 的极简任务工作台 Demo。这个项目不是为了做复杂业务，而是为了让你看清 React 企业项目里常见的分层：`router`、`providers`、`layouts`、`pages`、`features`、`api`、`stores`、`components`、`styles` 分别应该放什么。

## 安装与启动

```bash
npm install
npm run dev
```

构建验证：

```bash
npm run build
```

## 学习重点

- `app/router.tsx`：集中配置路由和登录态保护。
- `app/providers.tsx`：集中组装全局 Provider，目前包含 `QueryClientProvider`。从前端角度看，它是全局上下文能力的装配入口；从后端类比看，可以先理解成全局客户端能力的配置/初始化入口。
- `api/request.ts`：封装 axios 实例、`baseURL`、`token` 请求拦截器和统一错误处理。
- `features/tasks/api.ts`：任务业务 API，请求函数内部调用 `request`，并用 mock adapter 模拟后端。
- `features/tasks/hooks.ts`：任务服务端状态 hooks，由 TanStack Query 管理 `loading`、`error`、缓存和刷新。
- `stores/authStore.ts`：Zustand + persist 管理 `token`、`user`。
- `stores/appStore.ts`：Zustand + persist 管理 `theme`、`sidebarCollapsed`。
- `pages/TaskListPage`：演示关键词 300ms 防抖、刷新按钮 1000ms 节流、页面级视图模式本地存储。

## 完整目录结构

```text
src/
  main.tsx                     # 前端入口，类似后端应用启动入口
  App.tsx                      # 根组件，类似后端应用装配入口
  vite-env.d.ts                # Vite 全局类型声明，类似前端项目级类型补充入口

  app/                         # 应用层，类似后端的 app/bootstrap/config 装配层
    router.tsx                 # 路由配置，类似后端 route 注册
    providers.tsx             # 全局 Provider 装配，类似中间件/容器注册

  layouts/                     # 布局层，类似后端没有直接对应，偏页面骨架模板
    AppLayout.tsx

  pages/                       # 页面层，类似后端 controller + view 的入口层
    LoginPage/
      index.tsx
    TaskListPage/
      index.tsx
    TaskDetailPage/
      index.tsx
    SettingsPage/
      index.tsx
    NotFoundPage/
      index.tsx

  features/                    # 业务模块层，类似后端按领域拆分的 module/domain
    tasks/
      api.ts                   # 任务模块接口函数，类似 service 调远端接口
      hooks.ts                 # 任务模块查询 hooks，类似 service/use-case 封装
      types.ts                 # 任务模块 DTO/VO/枚举，类似后端 types/entity dto
      components/              # 任务模块私有组件，类似模块内部 view partial
        TaskCard.tsx
        TaskFilter.tsx
        TaskStatusBadge.tsx
        TaskEmpty.tsx

    auth/
      api.ts                   # 登录接口函数
      types.ts                 # 登录相关类型

  stores/                      # 全局客户端状态，类似后端 session/context 的前端持有层
    authStore.ts
    appStore.ts

  api/                         # 基础设施层，类似后端 http client / request 基座
    request.ts

  components/                  # 通用组件层，类似公共 view 组件/共享 UI 片段
    Loading.tsx
    ErrorState.tsx
    EmptyState.tsx

  styles/                      # 样式层，类似前端专属资源目录
    index.css
```

## 从后端视角理解这些目录

- `pages/`：最像后端的 `controller` 入口。页面负责接参数、调 hooks、决定渲染什么。
- `features/`：最像后端按业务拆的 `module`。一个模块里放自己的接口、类型、查询逻辑和私有组件。
- `features/*/api.ts`：像后端里某个 service 去调用外部接口或数据库访问层，但这里调用的是前端 request。
- `features/*/hooks.ts`：像后端里的 use-case/application service，把“怎么查数据、怎么缓存、怎么管理 loading/error”统一封装。
- `stores/`：不是数据库，也不是服务端 session，更像前端本地的全局上下文。
- `api/request.ts`：像后端统一 HTTP client、统一拦截器、统一错误处理。
- `components/`：类似公共模板片段或共享组件库。
- `layouts/`：类似统一页面模板，比如管理后台的公共壳子。

## 当前项目和 Vite 原始模板的区别

如果你执行的是：

```bash
npm create vite@latest
```

然后选择 `React + TypeScript`，原始项目通常比现在简单很多，结构大概是：

```text
my-app/
  public/
  src/
    assets/
    App.tsx
    main.tsx
    index.css
  index.html
  package.json
  package-lock.json
  tsconfig.json
  tsconfig.app.json
  tsconfig.node.json
  vite.config.ts
  eslint.config.js
```

也就是说，Vite 原始模板只负责两件事：

- 让 React + TypeScript 项目能跑起来。
- 给你最基础的入口文件、样式文件、构建配置。

而当前这个项目额外加了这些企业项目常见结构：

- `app/`
- `layouts/`
- `pages/`
- `features/`
- `stores/`
- `api/`
- `components/`
- `styles/`

这些都不是 Vite 模板自动生成的，而是为了让项目更适合学习分层而手动补出来的。

## 哪些文件是模板自带的，哪些是后加的

### 1. Vite React TypeScript 模板通常自带

- `src/App.tsx`
- `src/main.tsx`
- `index.html`
- `package.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `eslint.config.js`
- `public/`

### 2. 执行 `npm install` 后自动生成

- `node_modules/`
- `package-lock.json`

### 3. 安装 Tailwind 相关依赖后生成或手动添加

- `tailwind.config.js`
- `postcss.config.js`

这两个文件不是 React/Vite 原始模板自带的。

常见做法是先安装：

```bash
npm install -D tailwindcss postcss autoprefixer
```

然后执行：

```bash
npx tailwindcss init -p
```

这条命令通常会帮你生成：

- `tailwind.config.js`
- `postcss.config.js`

其中：

- `tailwind.config.js`：告诉 Tailwind 去扫描哪些文件、主题怎么扩展。
- `postcss.config.js`：告诉 PostCSS 处理 CSS 时要启用哪些插件。这里的 `tailwindcss` 和 `autoprefixer` 都是 PostCSS 插件。
- 如果后面想继续加别的 PostCSS 插件，通常做法是先执行 `npm install -D <插件包名>`，再把对应的插件名和配置手动加到 `postcss.config.js` 的 `plugins` 里。

### 4. 当前项目里属于我们手动补充的结构

- `src/app/`
- `src/layouts/`
- `src/pages/`
- `src/features/`
- `src/stores/`
- `src/api/`
- `src/components/`
- `src/styles/`
- `src/vite-env.d.ts`
- `public/favicon.svg`

这些不是脚手架自动生成的，而是为了项目分层、演示路由/状态管理/请求封装而手动加上的。

其中：

- `src/vite-env.d.ts`：放 Vite 的全局类型声明，也可以顺手放静态资源导入声明、`import.meta.env` 相关类型、全局 `window` 扩展等项目级声明。

## 状态边界

- React `useState`：输入框实时值、提交中、局部状态。
- TanStack Query：任务列表、任务详情、`loading`、`error`、`refetch`、缓存。
- Zustand：`token`、`user`、`theme`、`sidebarCollapsed` 等全局客户端状态。
- Zustand persist：刷新后需要保留的全局状态。
- ahooks `useLocalStorageState`：任务列表视图模式这种页面级轻量偏好。

## ahooks 使用位置

- `useDebounce`：`TaskListPage` 的关键词搜索，默认 `wait = 300ms`。
- `useThrottleFn`：`TaskListPage` 的刷新按钮，默认 `wait = 1000ms`。
- `useBoolean`：`AppLayout` 的移动端菜单展开/收起。
- `useLocalStorageState`：`TaskListPage` 的 `card/list` 视图模式。

没有使用 `ahooks` 的 `useRequest`，服务端请求状态统一交给 TanStack Query。
