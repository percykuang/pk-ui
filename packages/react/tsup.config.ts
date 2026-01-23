import fs from 'node:fs';
import path from 'node:path';

import { defineConfig } from 'tsup';

import { addExtensionToImports } from './helpers/addExtensionToImports';
import { lessExtractPlugin } from './plugins/esbuild-plugin-less-extract';

const isProd = process.env.BUILD_ENV === 'production';

// 动态扫描 src 目录下的组件
function getComponentEntries() {
  const srcDir = path.resolve(__dirname, 'src');
  const entries: Record<string, string> = {};

  fs.readdirSync(srcDir).forEach((name) => {
    const componentDir = path.join(srcDir, name);
    const indexFile = path.join(componentDir, 'index.tsx');

    // 只处理包含 index.tsx 的目录
    if (fs.statSync(componentDir).isDirectory() && fs.existsSync(indexFile)) {
      entries[`${name}/index`] = `src/${name}/index.tsx`;
    }
  });

  return entries;
}

export default defineConfig([
  // 主入口（只包含 re-export 语句，不打包组件代码）
  {
    entry: ['src/index.ts'],
    outDir: 'dist',
    format: ['esm', 'cjs'],
    dts: true,
    clean: true,
    sourcemap: !isProd,
    bundle: false,
    external: ['react', 'react-dom'],
    async onSuccess() {
      const distDir = path.resolve(__dirname, 'dist');
      addExtensionToImports(distDir);
    }
  },
  // 按组件分包（CSS 独立提取）
  {
    entry: getComponentEntries(),
    outDir: 'dist',
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: !isProd,
    splitting: false,
    external: ['react', 'react-dom'],
    esbuildPlugins: [lessExtractPlugin()]
  }
]);
