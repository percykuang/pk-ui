// @ts-check
import { readdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 动态读取 packages 目录下的子包
const packagesDir = resolve(__dirname, 'packages');
const packageScopes = readdirSync(packagesDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((dir) => dir.name);

// 预定义的全局 scope
const globalScopes = [
  'website', // 文档网站
  'repo', // 仓库级别
  'release', // 发布相关
  'deps' // 依赖更新
];

// 合并所有有效的 scope
const allScopes = [...packageScopes, ...globalScopes];

/** @type {import('@commitlint/types').UserConfig} */
export default {
  // 继承常规提交规范
  extends: ['@commitlint/config-conventional'],

  // 自定义规则
  rules: {
    // type 类型定义，表示 git 提交的类型
    'type-enum': [
      2,
      'always',
      [
        'feat', // 新功能
        'fix', // 修复 bug
        'docs', // 文档更新
        'style', // 代码格式（不影响代码运行的变动）
        'refactor', // 重构（既不是新增功能，也不是修复 bug）
        'perf', // 性能优化
        'test', // 测试相关
        'build', // 构建系统或外部依赖项的更改
        'ci', // CI 配置文件和脚本的更改
        'chore', // 其他不修改 src 或测试文件的更改
        'revert' // 回退之前的提交
      ]
    ],
    // scope 枚举：动态读取 packages + 预定义
    'scope-enum': [2, 'always', allScopes],
    // scope 大小写
    'scope-case': [2, 'always', 'lower-case'],
    // scope 必填
    'scope-empty': [2, 'never'],
    // subject 大小写不做限制
    'subject-case': [0],
    // subject 不允许为空
    'subject-empty': [2, 'never'],
    // subject 最大长度
    'subject-max-length': [2, 'always', 100],
    // type 不允许为空
    'type-empty': [2, 'never']
  }
};
