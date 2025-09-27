const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const path = require('path');

module.exports = defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, 'src/example'),
  publicDir: path.resolve(__dirname, 'src/example/public'),
  build: {
    outDir: path.resolve(__dirname, 'dist-example'),
    emptyOutDir: true,
  },
  server: {
    port: 3001,
    host: '0.0.0.0',
    open: true,
    cors: true,
    strictPort: false,
  },
  resolve: {
    alias: {
      'react-ui-component-library': path.resolve(__dirname, 'src'),
    },
  },
});