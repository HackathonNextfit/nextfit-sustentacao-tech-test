
import { StorybookConfig } from '@storybook/react-vite';

const config = {
  framework: '@storybook/react-vite',
  stories: [
    '../src/**/*.stories.@(js|jsx|ts|tsx)',
    './stories/**/*.stories.@(js|jsx|ts|tsx)',
  ],
  addons: []
};

export default config;
