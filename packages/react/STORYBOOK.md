# Storybook 使用指南

本文档介绍如何在 `@pk/ui` 包中使用 Storybook 进行组件开发和文档编写。

## 📋 目录

- [快速开始](#快速开始)
- [配置说明](#配置说明)
- [编写 Story](#编写-story)
- [文档功能](#文档功能)
- [开发工作流](#开发工作流)
- [构建和部署](#构建和部署)

---

## 🚀 快速开始

### 启动 Storybook

```bash
# 在 packages/ui 目录下
pnpm storybook

# 或在根目录
pnpm --filter @pk/ui storybook
```

Storybook 将启动在 http://localhost:6006/

### 构建静态文档

```bash
# 构建 Storybook 静态站点
pnpm build-storybook

# 输出目录：storybook-static/
```

---

## ⚙️ 配置说明

### 技术栈

- **Storybook 8.6.15** - 最新稳定版本
- **React + Vite** - 基于 Vite 的快速构建
- **TypeScript** - 完整类型支持
- **Less** - 样式预处理器（自动支持）

### 核心配置文件

#### `.storybook/main.ts`

```typescript
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  // Story 文件匹配模式
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  // 插件配置
  addons: [
    '@storybook/addon-essentials', // 核心插件集合
    '@storybook/addon-interactions', // 交互测试
    '@storybook/addon-links' // 跨 Story 链接
  ],

  // 框架配置
  framework: {
    name: '@storybook/react-vite',
    options: {}
  },

  // 自动文档生成
  docs: {
    autodocs: 'tag' // 使用 tags: ['autodocs'] 自动生成文档
  },

  // TypeScript 配置
  typescript: {
    reactDocgen: 'react-docgen-typescript' // 自动提取组件 Props
  }
};
```

#### `.storybook/preview.ts`

```typescript
import type { Preview } from '@storybook/react';

import '../src/Button/style.less';

// 导入全局样式

const preview: Preview = {
  parameters: {
    // 控制器配置
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    // 文档配置
    docs: {
      toc: true // 显示目录
    }
  }
};
```

### Less 支持

Vite 原生支持 Less，无需额外配置：

1. 安装 `less` 包（已完成）
2. 在组件中直接 `import './style.less'`
3. Storybook 自动识别和编译

---

## 📝 编写 Story

### 基础 Story 模板

创建 `src/ComponentName/ComponentName.stories.tsx`：

```typescript
import type { Meta, StoryObj } from '@storybook/react';

import { ComponentName } from './index';

/**
 * ComponentName 组件的描述
 *
 * ## 使用场景
 * - 场景 1
 * - 场景 2
 */
const meta = {
  title: 'Components/ComponentName', // 侧边栏分组和标题
  component: ComponentName,
  parameters: {
    layout: 'centered', // 布局：centered | fullscreen | padded
    docs: {
      description: {
        component: '组件的详细描述'
      }
    }
  },
  tags: ['autodocs'], // 自动生成文档页面
  argTypes: {
    // Props 控制器配置
    onClick: { action: 'clicked' }
  }
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 默认状态
 */
export const Default: Story = {
  args: {
    // 默认 props
  }
};

/**
 * 主要按钮
 */
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary Button'
  }
};
```

### Story 命名规范

- **文件名**: `ComponentName.stories.tsx`
- **Story 名**: 使用 PascalCase（如 `Default`、`Primary`、`WithIcon`）
- **描述**: 使用 JSDoc 注释 `/** 描述 */`

### 常用参数

#### `title`

定义 Story 在侧边栏的位置：

```typescript
title: 'Components/Button'; // Components > Button
title: 'Forms/Input'; // Forms > Input
title: 'Layout/Grid/Row'; // Layout > Grid > Row
```

#### `layout`

控制 Story 画布布局：

- `centered` - 居中显示（适合小组件）
- `fullscreen` - 全屏显示（适合页面级组件）
- `padded` - 带内边距（默认）

#### `argTypes`

配置 Props 控制器：

```typescript
argTypes: {
  size: {
    control: { type: 'select' },
    options: ['small', 'medium', 'large']
  },
  disabled: {
    control: { type: 'boolean' }
  },
  onClick: {
    action: 'clicked'
  }
}
```

---

## 📚 文档功能

### 自动文档生成

在 Story 中添加 `tags: ['autodocs']`，Storybook 会自动生成：

- **Props 表格** - 从 TypeScript 类型自动提取
- **使用示例** - 基于 Story 代码
- **交互演示** - 所有 Story 的可视化展示

### 添加文档描述

#### 组件级描述

```typescript
const meta = {
  parameters: {
    docs: {
      description: {
        component: `
          ## 组件概述
          这是一个功能强大的按钮组件。

          ### 特性
          - 支持多种尺寸
          - 支持禁用状态
          - 支持图标
        `
      }
    }
  }
};
```

#### Story 级描述

```typescript
/**
 * 这是一个主要按钮的示例
 *
 * 主要按钮用于页面的主要操作
 */
export const Primary: Story = {
  args: { variant: 'primary' }
};
```

或使用 `parameters`：

```typescript
export const Primary: Story = {
  parameters: {
    docs: {
      description: {
        story: '主要按钮用于页面的主要操作'
      }
    }
  }
};
```

### MDX 文档

创建 `ComponentName.mdx` 文件编写自定义文档：

```mdx
import { Canvas, Meta, Story } from '@storybook/blocks';

import * as ButtonStories from './Button.stories';

<Meta of={ButtonStories} />

# Button 组件

自定义的文档内容...

## 示例

<Canvas of={ButtonStories.Primary} />
```

---

## 🔄 开发工作流

### 1. 创建组件

```bash
# 创建组件目录
mkdir src/NewComponent
touch src/NewComponent/index.tsx
touch src/NewComponent/style.less
touch src/NewComponent/NewComponent.stories.tsx
```

### 2. 编写组件代码

```typescript
// index.tsx
import './style.less';

interface NewComponentProps {
  text: string;
}

export const NewComponent: React.FC<NewComponentProps> = ({ text }) => {
  return <div className="new-component">{text}</div>;
};
```

### 3. 编写 Story

参考 [编写 Story](#编写-story) 章节

### 4. 启动 Storybook

```bash
pnpm storybook
```

### 5. 实时预览和调试

- 修改代码 → 自动热更新
- 使用 Controls 面板调整 Props
- 查看自动生成的文档

### 6. 导出组件

更新 `src/index.ts`：

```typescript
export { NewComponent } from './NewComponent';
export type { NewComponentProps } from './NewComponent';
```

---

## 🏗️ 构建和部署

### 构建静态站点

```bash
pnpm build-storybook
```

输出目录：`storybook-static/`

### 部署选项

#### 方式 1：Vercel

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
cd storybook-static
vercel
```

#### 方式 2：GitHub Pages

在 `.github/workflows/deploy-storybook.yml`：

```yaml
name: Deploy Storybook

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - run: pnpm install
      - run: pnpm --filter @pk/ui build-storybook

      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./packages/ui/storybook-static
```

#### 方式 3：Chromatic（推荐）

Chromatic 提供自动化视觉测试和部署：

```bash
# 安装
pnpm add -D chromatic

# 部署
npx chromatic --project-token=<your-token>
```

---

## 🎨 最佳实践

### 1. Story 组织

```
src/
├── Button/
│   ├── index.tsx
│   ├── style.less
│   ├── Button.stories.tsx     ✅ 推荐
│   └── Button.test.tsx
```

### 2. 命名规范

- 文件名: `Button.stories.tsx`
- Story 导出: `export const Primary: Story`
- 描述清晰: 每个 Story 添加注释

### 3. Props 覆盖

确保 Story 覆盖组件的所有重要状态：

```typescript
export const Small: Story = { args: { size: 'small' } };
export const Medium: Story = { args: { size: 'medium' } };
export const Large: Story = { args: { size: 'large' } };
export const Disabled: Story = { args: { disabled: true } };
```

### 4. 交互测试

使用 `@storybook/addon-interactions`：

```typescript
import { userEvent, within } from '@storybook/test';

export const ClickTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await userEvent.click(button);
  }
};
```

### 5. 样式隔离

在 `.storybook/preview.ts` 中导入全局样式：

```typescript
import '../src/Button/style.less';
import '../src/Input/style.less';
import '../src/global.less';
```

---

## 📋 常见问题

### 1. Less 文件不编译？

确保安装了 `less` 包：

```bash
pnpm add -D less
```

### 2. 组件 Props 不显示？

检查 TypeScript 类型定义：

```typescript
// ✅ 正确
export interface ButtonProps {
  /** 按钮文本 */
  text: string;
}

// ❌ 错误
type ButtonProps = any;
```

### 3. Story 不显示？

检查文件命名和位置：

- 文件名必须匹配 `*.stories.tsx`
- 文件必须在 `src/` 目录下
- 必须有 `export default` meta

### 4. 热更新不生效？

重启 Storybook：

```bash
# 停止
Ctrl+C

# 重启
pnpm storybook
```

---

## 🔗 参考资料

- [Storybook 官方文档](https://storybook.js.org/docs)
- [React + Vite 指南](https://storybook.js.org/docs/get-started/frameworks/react-vite)
- [编写 Stories](https://storybook.js.org/docs/writing-stories)
- [文档功能](https://storybook.js.org/docs/writing-docs)
- [Addon 集合](https://storybook.js.org/docs/essentials)

---

**开始编写你的第一个 Story 吧！** 🚀
