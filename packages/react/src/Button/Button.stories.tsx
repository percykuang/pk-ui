import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './index';

/**
 * Button 组件用于触发操作
 *
 * ## 使用场景
 * - 表单提交
 * - 触发操作
 * - 页面跳转
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Button 组件是最基础的交互组件，用于触发各种操作。'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {}
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 默认按钮
 */
export const Default: Story = {
  args: {}
};

/**
 * 主要按钮
 */
export const Primary: Story = {
  args: {}
};

/**
 * 次要按钮
 */
export const Secondary: Story = {
  args: {}
};
