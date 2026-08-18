import { createModuleFederationConfig } from '@module-federation/vite';

export default createModuleFederationConfig({
  name: 'remote',
  filename: 'remoteEntry.js',
  manifest: true,
  exposes: {
    './Button': './src/components/Button/Button.tsx',
    './Input': './src/components/Input/Input.tsx',
    './Select': './src/components/Select/Select.tsx',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
    'react-router': { singleton: true },
  },
});
