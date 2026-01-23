import fs from 'node:fs';
import path from 'node:path';

// 为 ESM 输出添加 .js 扩展名
export function addExtensionToImports(distDir: string) {
  function processFile(filePath: string) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let modified = false;

    // 匹配 import 语句中的相对路径
    content = content.replace(
      /from\s+["'](\.\/.+?)["']/g,
      (match, importPath) => {
        // 如果已经有扩展名，不处理
        if (
          importPath.endsWith('.js') ||
          importPath.endsWith('.mjs') ||
          importPath.endsWith('.cjs')
        ) {
          return match;
        }
        modified = true;
        return `from "${importPath}/index.js"`;
      }
    );

    // 处理 export from 语句
    content = content.replace(
      /export\s+\{[^}]+\}\s+from\s+["'](\.\/.+?)["']/g,
      (match, importPath) => {
        if (
          importPath.endsWith('.js') ||
          importPath.endsWith('.mjs') ||
          importPath.endsWith('.cjs')
        ) {
          return match;
        }
        modified = true;
        return match.replace(`"${importPath}"`, `"${importPath}/index.js"`);
      }
    );

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf-8');
      console.log(`✓ Added extensions to: ${path.relative(distDir, filePath)}`);
    }
  }

  function walkDir(dir: string) {
    const files = fs.readdirSync(dir);
    files.forEach((file) => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        walkDir(filePath);
      } else if (file.endsWith('.js') && !file.endsWith('.cjs')) {
        // 只处理 ESM 文件
        processFile(filePath);
      }
    });
  }

  if (fs.existsSync(distDir)) {
    walkDir(distDir);
  }
}
