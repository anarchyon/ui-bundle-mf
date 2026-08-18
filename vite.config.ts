import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { federation } from '@module-federation/vite';
import mfConfig from './module-federation.config.ts';
import tailwindcss from '@tailwindcss/vite';
import vitePluginSvgr from 'vite-plugin-svgr';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    federation(mfConfig),
    vitePluginSvgr(),
  ],
  server: {
    port: 3001,
    strictPort: true,
  },
});
