// @ts-check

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
    // subject 大小写不做限制
    'subject-case': [0],
    // subject 不允许为空
    'subject-empty': [2, 'never'],
    // subject 最大长度
    'subject-max-length': [2, 'always', 100],
    // type 不允许为空
    'type-empty': [2, 'never'],
    // scope 可以为空
    'scope-empty': [0]
  },

  // 提示信息
  prompt: {
    messages: {
      type: '选择你要提交的类型:',
      scope: '选择一个提交范围（可选）:',
      subject: '填写简短精炼的变更描述:',
      body: '填写更加详细的变更描述（可选）:',
      footer: '列举关联的 issue（可选）:',
      confirmCommit: '确认提交?'
    },
    types: [
      { value: 'feat', name: 'feat:     新功能' },
      { value: 'fix', name: 'fix:      修复 bug' },
      { value: 'docs', name: 'docs:     文档更新' },
      { value: 'style', name: 'style:    代码格式（不影响功能）' },
      { value: 'refactor', name: 'refactor: 重构代码' },
      { value: 'perf', name: 'perf:     性能优化' },
      { value: 'test', name: 'test:     测试相关' },
      { value: 'build', name: 'build:    构建系统或依赖项' },
      { value: 'ci', name: 'ci:       CI 配置' },
      { value: 'chore', name: 'chore:    其他修改' },
      { value: 'revert', name: 'revert:   回退提交' }
    ]
  }
};
