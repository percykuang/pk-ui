import { pluginPreview } from '@rspress/plugin-preview';
import { resolve } from 'path';
import { defineConfig } from 'rspress/config';

export default defineConfig({
  root: 'website',
  title: 'Dew UI',
  description: 'A modern React component library',
  outDir: 'website_build',

  // 插件配置
  plugins: [pluginPreview()],

  // 构建配置
  builderConfig: {
    resolve: {
      alias: {
        '@dew-ui/react': resolve(__dirname, './packages/react/src'),
        '@dew-ui/hooks': resolve(__dirname, './packages/hooks/src'),
        '@dew-ui/utils': resolve(__dirname, './packages/utils/src')
      }
    }
  }
});
