#!/usr/bin/env node

import { execSync } from 'child_process';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 检查是否在根目录
const rootDir = resolve(__dirname, '..');
const currentDir = process.cwd();

// 检查当前目录是否是根目录
const isRoot = currentDir === rootDir;

if (!isRoot) {
  console.log('\n📍 检测到你在子目录中,自动切换到根目录执行 commit...\n');
  console.log(`   ${currentDir}`);
  console.log(`   ↓`);
  console.log(`   ${rootDir}\n`);
}

// 在根目录执行 git-cz
try {
  execSync('pnpm exec git-cz', {
    stdio: 'inherit',
    cwd: rootDir // 总是在根目录执行
  });
} catch (error) {
  process.exit(error.status || 1);
}
