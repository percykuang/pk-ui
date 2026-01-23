// @ts-check

/** @type {import('stylelint').Config} */
export default {
  customSyntax: 'postcss-less',
  // 1. 继承 Less 标准规则
  extends: [
    'stylelint-config-standard' // 基础规则
    // 注意：Less 没有官方 config，用 standard 即可
  ],

  // 2. 插件
  plugins: ['@stylistic/stylelint-plugin', 'stylelint-order', 'stylelint-less'],

  // 3. 自定义规则
  rules: {
    // ============ 命名规范（kebab-case）============

    // 类名：必须使用短横线连接
    'selector-class-pattern': [
      '^[a-z]([a-z0-9-]+)?$',
      {
        message: '类名必须使用小写字母和短横线（kebab-case），例如：my-button'
      }
    ],

    // ID 选择器：必须使用短横线连接
    'selector-id-pattern': [
      '^[a-z]([a-z0-9-]+)?$',
      {
        message: 'ID 必须使用小写字母和短横线（kebab-case）'
      }
    ],

    // CSS 自定义属性（变量）：必须使用短横线
    'custom-property-pattern': [
      '^[a-z]([a-z0-9-]+)?$',
      {
        message: 'CSS 变量必须使用短横线（kebab-case），例如：--primary-color'
      }
    ],

    // keyframes 名称：必须使用短横线
    'keyframes-name-pattern': [
      '^[a-z]([a-z0-9-]+)?$',
      {
        message: 'keyframes 名称必须使用短横线（kebab-case）'
      }
    ],

    // ============ 风格规则 ============
    '@stylistic/color-hex-case': 'lower',

    // ============ 排序规则 ============
    'order/order': [
      'custom-properties', // CSS 变量
      'declarations', // CSS 属性
      'rules', // 嵌套规则
      'at-rules' // @media 等
    ],

    'order/properties-order': [
      // 定位
      {
        groupName: 'positioning',
        properties: ['position', 'top', 'right', 'bottom', 'left', 'z-index']
      },
      // 盒模型
      {
        groupName: 'box-model',
        properties: [
          'display',
          'flex',
          'flex-direction',
          'flex-wrap',
          'justify-content',
          'align-items',
          'align-content',
          'gap',
          'grid',
          'grid-template-columns',
          'grid-template-rows',
          'width',
          'height',
          'min-width',
          'min-height',
          'max-width',
          'max-height',
          'margin',
          'margin-top',
          'margin-right',
          'margin-bottom',
          'margin-left',
          'padding',
          'padding-top',
          'padding-right',
          'padding-bottom',
          'padding-left',
          'overflow',
          'overflow-x',
          'overflow-y'
        ]
      },
      // 排版
      {
        groupName: 'typography',
        properties: [
          'font',
          'font-family',
          'font-size',
          'font-weight',
          'font-style',
          'line-height',
          'letter-spacing',
          'text-align',
          'text-decoration',
          'text-transform',
          'text-overflow',
          'white-space',
          'word-break',
          'word-wrap'
        ]
      },
      // 视觉
      {
        groupName: 'visual',
        properties: [
          'color',
          'background',
          'background-color',
          'background-image',
          'background-size',
          'background-position',
          'background-repeat',
          'border',
          'border-top',
          'border-right',
          'border-bottom',
          'border-left',
          'border-width',
          'border-style',
          'border-color',
          'border-radius',
          'box-shadow',
          'outline',
          'opacity',
          'visibility'
        ]
      },
      // 动画
      {
        groupName: 'animation',
        properties: [
          'transition',
          'transition-property',
          'transition-duration',
          'transition-timing-function',
          'transform',
          'transform-origin',
          'animation',
          'animation-name',
          'animation-duration'
        ]
      },
      // 其他
      {
        groupName: 'misc',
        properties: [
          'cursor',
          'pointer-events',
          'user-select',
          'resize',
          'appearance'
        ]
      }
    ],

    // ============ 其他推荐规则 ============

    // 颜色相关
    'color-no-invalid-hex': true,
    'color-hex-length': 'short',
    'color-named': 'never',

    // 允许空文件
    'no-empty-source': null,

    'declaration-property-value-no-unknown': [
      true,
      {
        propertiesSyntax: {
          color: '<color> | fade( <color> , <percentage> )',
          'background-color': '<color> | fade( <color> , <percentage> )',
          'border-color': '<color> | fade( <color> , <percentage> )'
        }
      }
    ],

    // 关闭一些过于严格的规则
    'declaration-empty-line-before': null,
    'no-descending-specificity': null,

    // 允许未知的伪类（Less 可能会用到）
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'local']
      }
    ],

    // 允许未知的 @ 规则（Less 的 @import 等）
    'at-rule-no-unknown': null
  },

  // 4. 忽略文件
  ignoreFiles: [
    '**/dist/**',
    '**/build/**',
    '**/node_modules/**',
    '**/.rspress/**',
    '**/.next/**',
    '**/coverage/**',
    '**/website_build/**',
    '**/*.js',
    '**/*.jsx',
    '**/*.ts',
    '**/*.tsx'
  ]
};
