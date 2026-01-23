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
  args: {
    children: '默认按钮'
  }
};

/**
 * 主要按钮
 */
export const Primary: Story = {
  args: {
    type: 'primary',
    children: '主要按钮'
  }
};

/**
 * 虚线按钮
 */
export const Dashed: Story = {
  args: {
    type: 'dashed',
    children: '虚线按钮'
  }
};

/**
 * 文本按钮
 */
export const Text: Story = {
  args: {
    type: 'text',
    children: '文本按钮'
  }
};

/**
 * 链接按钮
 */
export const Link: Story = {
  args: {
    type: 'link',
    children: '链接按钮'
  }
};

export const Small: Story = {
  args: {
    size: 'small',
    children: 'Small'
  }
};

export const Medium: Story = {
  args: {
    children: 'Medium'
  }
};

export const Large: Story = {
  args: {
    size: 'large',
    children: 'Large'
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: '按钮'
  }
};
