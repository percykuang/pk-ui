# Rspress 文档系统

PK UI 使用 Rspress 构建组件文档站点，支持直接在 Markdown 中渲染 React 组件！

## 🎉 核心优势

- ✅ **直接渲染 React 组件** - 在 MDX 中写 JSX，实时查看效果
- ✅ **极速构建** - 基于 Rspack，构建速度极快
- ✅ **代码预览** - 使用 `preview` 标记自动生成可交互的演示
- ✅ **自动导航** - 基于文件结构自动生成导航
- ✅ **热更新** - 修改文档实时预览
- ✅ **中文文档** - 字节跳动团队维护，中文支持完善

## 🚀 快速开始

### 启动开发服务器

```bash
pnpm docs:dev
```

访问 http://localhost:5173/ 查看文档站点。

### 构建静态站点

```bash
pnpm docs:build
```

输出目录：`doc_build/`

### 预览构建结果

```bash
pnpm docs:preview
```

## 📝 添加新组件文档

### 1. 创建 MDX 文件

在 `website/components/` 下创建新文件（**注意使用 `.mdx` 扩展名**）：

```bash
# 例如：添加 Input 组件文档
touch website/components/input.mdx
```

### 2. 编写文档（可以直接渲染 React 组件！）

```mdx
# Input 输入框

import { Input } from '@pk/ui';
import '@pk/ui/dist/index.css';

输入框的简短描述。

## 基础用法

\`\`\`tsx preview
import { Input } from '@pk/ui';

export default function App() {
  return <Input placeholder="请输入内容" />;
}
\`\`\`

## API

| 属性        | 说明   | 类型       | 默认值 |
| ----------- | ------ | ---------- | ------ |
| placeholder | 占位符 | \`string\` | -      |
```

### 3. 查看效果

运行 `pnpm docs:dev`，组件会**直接渲染**在页面上！🎉

## ✨ 核心功能

### 1. 代码预览（Preview）

使用 `preview` 标记可以同时显示代码和效果：

````mdx
```tsx preview
import { Button } from '@pk/ui';

export default function App() {
  return <Button>点击我</Button>;
}
```
````

效果：

- 上方显示代码
- 下方显示实时渲染的组件
- 代码可以复制

### 2. 直接渲染组件

在 MDX 中直接使用 React 组件：

```mdx
import { Button } from '@pk/ui';

<Button>这个按钮会直接显示在页面上</Button>
```

### 3. 交互式演示

可以写有状态的组件：

````mdx
```tsx preview
import { Button } from '@pk/ui';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>点击次数: {count}</p>
      <Button onClick={() => setCount(count + 1)}>点击 +1</Button>
    </div>
  );
}
```
````

### 4. 代码高亮

支持多种语言的代码高亮：

````mdx
```tsx
// TypeScript + JSX
```

```bash
# Shell
```

```css
/* CSS */
```
````

### 5. 提示框

```mdx
:::tip
这是一个提示
:::

:::warning
这是一个警告
:::

:::danger
这是一个危险提示
:::

:::info
这是一个信息提示
:::
```

### 6. 代码组

展示多种包管理器的安装方式：

````mdx
:::code-group

```bash [pnpm]
pnpm add @pk/ui
```

```bash [npm]
npm install @pk/ui
```

```bash [yarn]
yarn add @pk/ui
```

:::
````

## 📁 目录结构

```
website/                       # 文档网站源码
├── .rspress/                  # Rspress 运行时目录
│   └── theme/                 # 主题定制
│       └── index.tsx          # 主题入口（已全局导入 CSS）
├── index.mdx                  # 首页
├── guide/                     # 指南文档
│   └── getting-started.mdx    # 快速开始
├── components/                # 组件文档
│   └── button.mdx             # Button 组件
├── public/                    # 静态资源
│   └── favicon.ico            # 网站图标
rspress.config.ts              # Rspress 配置
website_build/                 # 构建输出（自动生成）
```

## 🎨 配置说明

### Rspress 配置

`rspress.config.ts` 包含所有配置：

```typescript
import { pluginPreview } from '@rspress/plugin-preview';
import { resolve } from 'path';
import { defineConfig } from 'rspress/config';

export default defineConfig({
  root: 'website',
  title: 'PK UI',
  description: 'React 组件库',
  outDir: 'website_build',

  // 插件配置
  plugins: [pluginPreview()], // 代码预览插件

  // 路径别名（使用 resolve.alias，不是 source.alias）
  builderConfig: {
    resolve: {
      alias: {
        '@pk/ui': resolve(__dirname, './packages/ui/src'),
        '@pk/hooks': resolve(__dirname, './packages/hooks/src'),
        '@pk/utils': resolve(__dirname, './packages/utils/src')
      }
    }
  }
});
```

### 主题配置

`website/.rspress/theme/index.tsx` 用于全局导入样式：

```tsx
import DefaultTheme from 'rspress/theme';

import '../../../packages/ui/dist/index.css';

export default {
  ...DefaultTheme
};
```

**好处**：

- ✅ 无需在每个 MDX 文件中导入 CSS
- ✅ 样式全局生效
- ✅ 简化文档编写

## 🚀 部署

### GitHub Pages（自动部署）

项目已配置 GitHub Actions（`.github/workflows/deploy-docs.yml`）。

**工作流程：**

1. 推送代码到 `main` 分支
2. 自动构建文档
3. 部署到 GitHub Pages

访问：`https://your-username.github.io/pk-ui/`

### Vercel

1. 在 Vercel 导入项目
2. 构建命令：`pnpm docs:build`
3. 输出目录：`doc_build`

### Netlify

1. 在 Netlify 导入项目
2. 构建命令：`pnpm docs:build`
3. 发布目录：`doc_build`

## 📝 编写规范

### 每个组件文档应包含

1. **组件说明** - 简短描述
2. **基础用法** - 最简单的示例（使用 preview）
3. **不同状态** - 各种状态演示
4. **API 文档** - Props 表格
5. **注意事项** - 使用提示

### 文档模板

```mdx
# ComponentName 组件名

组件的简短描述。

## 基础用法

\`\`\`tsx preview
import { ComponentName } from '@pk/ui';

export default function App() {
  return <ComponentName />;
}
\`\`\`

## 不同状态

\`\`\`tsx preview
import { ComponentName } from '@pk/ui';

export default function App() {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <ComponentName />
      <ComponentName variant="primary" />
    </div>
  );
}
\`\`\`

## API

### ComponentName Props

| 属性  | 说明 | 类型       | 默认值 |
| ----- | ---- | ---------- | ------ |
| prop1 | 说明 | \`string\` | -      |

## 注意事项

:::warning
使用时需要注意...
:::
```

## 🆚 与 Storybook 的关系

| 工具          | 用途     | 优势                          |
| ------------- | -------- | ----------------------------- |
| **Rspress**   | 文档站点 | 直接渲染 React 组件，SEO 友好 |
| **Storybook** | 组件开发 | 交互式调试，Props 控制器      |

**推荐工作流：**

1. **开发阶段** → 用 Storybook 开发和调试组件
2. **文档编写** → 用 Rspress 编写使用文档和演示
3. **对外展示** → Rspress 文档站点

两者互补，各有优势！

## ⚠️ 常见问题

### 1. 组件样式不显示

**已解决**: 样式已在主题文件中全局导入 (`docs/.rspress/theme/index.tsx`)，无需在每个 MDX 文件中导入。

### 2. 组件导入失败

**检查**: `rspress.config.ts` 中的 alias 配置是否正确。

### 3. 热更新不生效

**解决**: 重启开发服务器 `pnpm docs:dev`

### 4. Preview 代码块不显示预览

**原因**: 没有安装 `@rspress/plugin-preview` 插件

**解决**: 确保在 `rspress.config.ts` 中配置了：

```typescript
import { pluginPreview } from '@rspress/plugin-preview';

plugins: [pluginPreview()];
```

## 📚 参考资料

- [Rspress 官方文档](https://rspress.dev/)
- [插件文档](https://rspress.dev/plugin/introduction.html)
- [MDX 语法](https://mdxjs.com/)

---

## 🎯 下一步

1. **运行开发服务器**: `pnpm docs:dev`
2. **查看效果**: 访问 http://localhost:5173/
3. **添加组件文档**: 创建 `.mdx` 文件，直接写 JSX！
4. **推送代码**: 自动部署到 GitHub Pages

**现在就可以在文档中直接渲染 React 组件了！** 🎉
