import * as fs from 'node:fs';
import { createRequire } from 'node:module';
import * as path from 'node:path';

import type { Plugin } from 'esbuild';

const require = createRequire(import.meta.url);
const less = require('less') as {
  render: (
    input: string,
    options?: { filename?: string; paths?: string[] }
  ) => Promise<{ css: string }>;
};

interface LessExtractPluginOptions {
  /** Less 编译选项 */
  lessOptions?: { filename?: string; paths?: string[] };
}

interface CssFile {
  /** CSS 输出路径 */
  outputPath: string;
  /** CSS 内容 */
  content: string;
}

/**
 * esbuild 插件：提取 Less 文件为独立的 CSS 文件
 *
 * 功能：
 * 1. 拦截 .less 文件的导入
 * 2. 将 Less 编译为 CSS
 * 3. 输出 CSS 文件（保持原文件名，如 style.less → style.css）
 * 4. 将 JS 中的 import './style.less' 替换为 import './style.css'
 */
export function lessExtractPlugin(
  options: LessExtractPluginOptions = {}
): Plugin {
  const cssFiles: Map<string, CssFile> = new Map();

  return {
    name: 'less-extract',
    setup(build) {
      const outdir = build.initialOptions.outdir || 'dist';

      // 拦截来自 less-extract 命名空间的 .css 导入，标记为 external
      // 这样 esbuild 不会尝试解析这个 CSS 文件（因为它还不存在）
      build.onResolve(
        { filter: /\.css$/, namespace: 'less-extract' },
        (args) => {
          return {
            path: args.path,
            external: true
          };
        }
      );

      // 拦截 .less 文件的解析
      build.onResolve({ filter: /\.less$/ }, (args) => {
        // 解析 less 文件的绝对路径
        const lessPath = path.resolve(path.dirname(args.importer), args.path);

        return {
          path: lessPath,
          namespace: 'less-extract',
          pluginData: {
            importer: args.importer,
            originalPath: args.path
          }
        };
      });

      // 加载并编译 .less 文件
      build.onLoad(
        { filter: /.*/, namespace: 'less-extract' },
        async (args) => {
          const lessPath = args.path;
          const originalPath = args.pluginData.originalPath as string;
          const importer = args.pluginData.importer as string;

          try {
            // 读取 Less 文件内容
            const lessContent = fs.readFileSync(lessPath, 'utf-8');

            // 编译 Less 为 CSS
            const result = await less.render(lessContent, {
              filename: lessPath,
              paths: [path.dirname(lessPath)],
              ...options.lessOptions
            });

            // 计算输出路径
            // 从 importer 路径推断组件目录
            // 例如: src/Button/index.tsx -> Button
            const srcDir = path.resolve(process.cwd(), 'src');
            const importerRelative = path.relative(srcDir, importer);
            const componentDir = path.dirname(importerRelative);

            // CSS 文件名保持原文件名，只改后缀
            const cssFileName = originalPath.replace(/\.less$/, '.css');
            const cssOutputPath = path.join(outdir, componentDir, cssFileName);

            // 存储 CSS 文件信息，等待 onEnd 时写入
            cssFiles.set(lessPath, {
              outputPath: cssOutputPath,
              content: result.css
            });

            // 返回重写后的 import 语句
            // import './style.less' -> import './style.css'
            const cssImportPath = originalPath.replace(/\.less$/, '.css');
            return {
              contents: `import '${cssImportPath}';`,
              loader: 'js',
              resolveDir: path.dirname(lessPath)
            };
          } catch (error) {
            return {
              errors: [
                {
                  text: `Failed to compile Less file: ${error instanceof Error ? error.message : String(error)}`,
                  location: { file: lessPath }
                }
              ]
            };
          }
        }
      );

      // 构建结束时写入 CSS 文件
      build.onEnd(() => {
        cssFiles.forEach((cssFile) => {
          // 确保目录存在
          const dir = path.dirname(cssFile.outputPath);
          if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
          }

          // 写入 CSS 文件
          fs.writeFileSync(cssFile.outputPath, cssFile.content, 'utf-8');
        });

        // 清空缓存，为下次构建做准备
        cssFiles.clear();
      });
    }
  };
}
