// @ts-check
import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import prettierPlugin from 'eslint-plugin-prettier';
import pluginReact from 'eslint-plugin-react';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** @type {import('eslint').Linter.Config[]} */
export default [
  // 基础规则
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettierConfig,

  // React 应用
  {
    files: ['packages/app/**/*.{js,jsx,ts,tsx}'],
    ...pluginReact.configs.flat.recommended,
    languageOptions: {
      globals: { ...globals.browser }
    },
    settings: {
      react: { version: 'detect' }
    },
    rules: {
      'react/react-in-jsx-scope': 'off'
    }
  },

  // Node.js 环境（库、配置文件）
  {
    files: [
      'packages/lib/**/*.{js,ts}',
      '**/webpack.config.ts',
      '**/rollup.config.ts'
    ],
    languageOptions: {
      globals: { ...globals.node }
    }
  },

  // Prettier 集成
  {
    plugins: { prettier: prettierPlugin },
    rules: {
      'prettier/prettier': 'error'
    }
  }
];
