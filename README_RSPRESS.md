# Rspress 配置完成总结

## ✅ 已完成的工作

1. **移除了 VitePress**
   - 卸载 vitepress 和 vue 依赖
   - 删除了 docs/.vitepress 目录
   - 删除了 VitePress 相关文档

2. **安装了 Rspress**
   - rspress@^1.47.0
   - @rspress/plugin-preview@^1.47.0
   - React 降级到 18.3.1（Rspress 要求）

3. **创建了配置文件**
   - `rspress.config.ts` - Rspress 主配置
   - 配置了路径别名 (`@pk/ui`, `@pk/hooks`, `@pk/utils`)
   - 启用了 preview 插件（代码预览功能）

4. **创建了文档内容**
   - `website/index.mdx` - 首页（Hero 风格）
   - `website/guide/getting-started.mdx` - 快速开始
   - `website/components/button.mdx` - Button 组件文档（含实时预览）

5. **更新了脚本**
   - `docs:dev` → `rspress dev`
   - `docs:build` → `rspress build`
   - `docs:preview` → `rspress preview`

6. **更新了部署配置**
   - `.gitignore` - 添加 `website_build` 和 `.rspress`
   - `.github/workflows/deploy-docs.yml` - 更新输出路径为 `website_build`
   - 文档目录重命名为 `website`（更符合语义）

7. **创建了使用文档**
   - `RSPRESS.md` - 详细的 Rspress 使用指南

## 🎯 核心特性

### 可以直接在 Markdown 中渲染 React 组件！

```mdx
\`\`\`tsx preview
import { Button } from '@pk/ui';
import '@pk/ui/dist/index.css';

export default function App() {
  return <Button>点击我</Button>;
}
\`\`\`
```

这段代码会：

- 上方显示代码
- 下方**实时渲染** Button 组件
- 用户可以直接交互

## 📝 使用方法

### 1. 构建组件（必须先执行）

```bash
pnpm run build
```

这会生成 `packages/ui/dist/index.css`，文档需要这个文件。

### 2. 启动文档站点

```bash
pnpm docs:dev
```

访问 http://localhost:3000/

### 3. 添加新组件文档

创建 `.mdx` 文件（注意扩展名）：

```bash
touch website/components/input.mdx
```

编写内容：

```mdx
# Input 输入框

\`\`\`tsx preview
import { Input } from '@pk/ui';
import '@pk/ui/dist/index.css';

export default function App() {
  return <Input placeholder="输入内容" />;
}
\`\`\`
```

## ✅ 问题已解决

### 已修复的问题

1. ✅ **CSS 导入问题** - 已通过创建主题文件全局导入样式解决
   - 创建了 `website/.rspress/theme/index.tsx`
   - 在主题文件中全局导入 `packages/ui/dist/index.css`
   - 移除了所有 MDX 文件中的 CSS 导入语句

2. ✅ **别名配置警告** - 已更新为推荐的配置
   - 将 `builderConfig.source.alias` 改为 `builderConfig.resolve.alias`
   - 消除了弃用警告

### 原先考虑的方案

#### 方案 1: 修改 rspress.config.ts（推荐）

```typescript
builderConfig: {
  source: {
    alias: {
      '@pk/ui': resolve(__dirname, './packages/ui/dist/index.js'),
      '@pk/ui/style.css': resolve(__dirname, './packages/ui/dist/index.css')
    }
  }
}
```

#### 方案 2: 简化文档写法

不使用别名，直接相对路径：

```mdx
\`\`\`tsx preview
import { Button } from '../../packages/ui/dist/index.js';
import '../../packages/ui/dist/index.css';

export default function App() {
  return <Button>点击我</Button>;
}
\`\`\`
```

#### 方案 3: 创建主题文件全局导入样式（已采用）

创建 `website/.rspress/theme/index.tsx`：

```tsx
import DefaultTheme from 'rspress/theme';

import '../../packages/ui/dist/index.css';

export default {
  ...DefaultTheme
};
```

然后文档中就不需要每次导入 CSS了：

```mdx
\`\`\`tsx preview
import { Button } from '@pk/ui';

export default function App() {
  return <Button>点击我</Button>;
}
\`\`\`
```

## 🚀 下一步

1. ✅ **调试别名配置** - 已完成，路径解析问题已解决
2. **完善文档内容** - 添加更多组件文档
3. **优化工作流** - 考虑添加 watch 模式自动构建

## 📚 参考资料

- [Rspress 官方文档](https://rspress.dev/)
- [RSPRESS.md](./RSPRESS.md) - 详细使用指南
- [BUILD.md](./BUILD.md) - 构建说明

## 💡 与 Storybook 的对比

现在你有两套系统：

| 工具          | 用途     | 优势                               |
| ------------- | -------- | ---------------------------------- |
| **Rspress**   | 文档站点 | 直接渲染 React，SEO 优化，轻量快速 |
| **Storybook** | 组件开发 | 交互式调试，Props 控制器，组件隔离 |

**推荐工作流：**

1. 用 Storybook 开发和调试组件
2. 用 Rspress 编写用户文档
3. 两者各司其职，互补使用

---

**关于目录结构**：

- ✅ 文档目录已重命名为 `website`（更符合语义）
- Rspress 的文档都在 `website/` 目录下
- 构建输出在 `website_build/` 目录
