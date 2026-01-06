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

  // 交互式提示配置
  prompt: {
    messages: {
      type: '🎯 选择你要提交的类型:',
      scope: '📦 选择一个提交范围（可选，回车跳过）:',
      customScope: '📦 请输入自定义的提交范围:',
      subject: '✍️  填写简短精炼的变更描述:\n',
      body: '📝 填写更加详细的变更描述（可选，回车跳过）:\n',
      breaking: '💥 列举非兼容性重大变更（可选，回车跳过）:\n',
      footer: '🔗 列举关联的 issue，例如: #31, #34（可选，回车跳过）:\n',
      confirmCommit: '✅ 确认提交以上信息吗?'
    },
    questions: {
      type: {
        description: '请选择提交类型',
        enum: {
          feat: {
            description: '✨ 新功能',
            title: 'Features',
            emoji: '✨'
          },
          fix: {
            description: '🐛 修复 Bug',
            title: 'Bug Fixes',
            emoji: '🐛'
          },
          docs: {
            description: '📝 文档更新',
            title: 'Documentation',
            emoji: '📝'
          },
          style: {
            description: '💄 代码格式（不影响功能，例如空格、分号等）',
            title: 'Styles',
            emoji: '💄'
          },
          refactor: {
            description: '♻️  代码重构（既不是新增功能，也不是修复 Bug）',
            title: 'Code Refactoring',
            emoji: '♻️'
          },
          perf: {
            description: '⚡ 性能优化',
            title: 'Performance Improvements',
            emoji: '⚡'
          },
          test: {
            description: '✅ 添加或修改测试',
            title: 'Tests',
            emoji: '✅'
          },
          build: {
            description: '📦 构建系统或外部依赖项的更改',
            title: 'Builds',
            emoji: '📦'
          },
          ci: {
            description: '🔧 CI 配置文件和脚本的更改',
            title: 'Continuous Integrations',
            emoji: '🔧'
          },
          chore: {
            description: '🎫 其他不修改 src 或测试文件的更改',
            title: 'Chores',
            emoji: '🎫'
          },
          revert: {
            description: '⏪ 回退之前的提交',
            title: 'Reverts',
            emoji: '⏪'
          }
        }
      },
      scope: {
        description: '此更改影响的范围',
        enum: {
          website: {
            description: '🌐 文档网站',
            title: 'Website'
          },
          ui: {
            description: '🎨 UI 组件',
            title: 'UI Components'
          },
          hooks: {
            description: '🪝 React Hooks',
            title: 'Hooks'
          },
          utils: {
            description: '🛠️  工具函数',
            title: 'Utils'
          },
          config: {
            description: '⚙️  配置文件',
            title: 'Config'
          },
          deps: {
            description: '📦 依赖更新',
            title: 'Dependencies'
          }
        }
      },
      subject: {
        description: '简短描述此次变更内容'
      },
      body: {
        description: '详细描述此次变更的动机和内容'
      },
      isBreaking: {
        description: '是否有破坏性变更?'
      },
      breaking: {
        description: '描述破坏性变更的内容'
      },
      isIssueAffected: {
        description: '此变更是否影响某些 issue?'
      },
      issues: {
        description: '添加 issue 引用 (例如: "fix #123", "re #123")'
      }
    }
  }
};
