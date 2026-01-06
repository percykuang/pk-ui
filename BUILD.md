# 构建说明

## 构建工具

本项目使用 **tsup** 作为构建工具。tsup 基于 esbuild，构建速度极快，配置简单，稳定可靠。

## 为什么选择 tsup？

✅ **极快的构建速度** - 基于 esbuild
✅ **零配置** - 开箱即用
✅ **完整的类型支持** - 自动生成 `.d.ts` 文件
✅ **成熟稳定** - 被大量生产项目使用
✅ **插件生态丰富** - 支持 Less/Sass/PostCSS 等
✅ **完美的 ESM/CJS 支持** - 同时生成两种格式

## 构建性能

⚡ **utils**: ~9ms
⚡ **hooks**: ~9ms
⚡ **ui**: ~13ms（包含 Less 编译）
🚀 **总计**: < 1秒完成所有包

## 快速开始

```bash
# 构建所有包
pnpm run build

# 开发模式（watch）
pnpm run dev

# 清理构建产物
pnpm run clean
```

## 配置示例

### utils/hooks 包配置

```typescript
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  external: ['react'] // hooks 需要
});
```

### UI 包配置（含 Less 支持）

```typescript
import { lessLoader } from 'esbuild-plugin-less';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  splitting: false,
  external: ['react', 'react-dom'],
  esbuildPlugins: [lessLoader()] // 自动处理 Less
});
```

## 样式处理

✅ 自动编译 Less 到 CSS
✅ 自动生成 CSS Source Map
✅ 支持 Less 的所有功能
✅ 零配置，开箱即用

## 构建产物

每个包生成：

- `index.cjs` + `index.js` - CJS/ESM 格式
- `index.d.cts` + `index.d.ts` - 类型声明
- `*.map` - Source Map
- `index.css`（仅 UI 包）- 编译后的样式

## 使用示例

```typescript
// 安装
npm install @pk/ui @pk/hooks @pk/utils

// 导入
import { Button } from '@pk/ui';
import '@pk/ui/style.css';
import { useMount } from '@pk/hooks';
import { log } from '@pk/utils';
```
