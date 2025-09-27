const resolve = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const typescript = require('@rollup/plugin-typescript');
const peerDepsExternal = require('rollup-plugin-peer-deps-external');
const postcss = require('rollup-plugin-postcss');
const { dts } = require('rollup-plugin-dts');
const fs = require('fs');
const path = require('path');

const packageJson = require('./package.json');
const terser = require('@rollup/plugin-terser');
// 获取所有组件入口
function getComponentEntries() {
  const componentsDir = path.join(__dirname, 'src/components');
  const entries = {};
  
  if (fs.existsSync(componentsDir)) {
    const items = fs.readdirSync(componentsDir);
    items.forEach(item => {
      const itemPath = path.join(componentsDir, item);
      if (fs.statSync(itemPath).isDirectory()) {
        const indexFile = path.join(itemPath, 'index.ts');
        if (fs.existsSync(indexFile)) {
          entries[item] = indexFile;
        }
      }
    });
  }
  
  return entries;
}

const componentEntries = getComponentEntries();

// 主包配置
const mainConfig = {
  input: 'src/index.ts',
  output: [
    {
      file: packageJson.main,
      format: 'cjs',
      sourcemap: false,
    },
    {
      file: packageJson.module,
      format: 'esm',
      sourcemap: false,
    },
  ],
  plugins: [
    peerDepsExternal(),
    resolve({
      browser: true,
    }),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json',
      exclude: ['**/*.stories.tsx', '**/*.test.tsx'],
    }),
    postcss({
      extract: true,
      minimize: true,
      modules: true,
      use: ['less'],
    }),
    terser()
  ],
  external: ['react', 'react-dom', 'antd'],
};

// 组件独立包配置 - 模仿antd的按需加载结构
const componentConfigs = Object.keys(componentEntries).map(componentName => {
  // 为组件名添加B前缀
  const prefixedComponentName = `Baidu${componentName}`;
  
  return {
    input: componentEntries[componentName],
    output: [
      {
        file: `dist/${componentName}/index.js`,
        format: 'cjs',
        sourcemap: false,
        exports: 'named',
      },
      {
        file: `dist/${componentName}/index.esm.js`,
        format: 'esm',
        sourcemap: false,
        exports: 'named',
      },
      {
        file: `dist/${componentName}/style/index.js`,
        format: 'cjs',
        sourcemap: false,
      },
      {
        file: `dist/${componentName}/style/index.esm.js`,
        format: 'esm',
        sourcemap: false,
      },
    ],
    plugins: [
      peerDepsExternal(),
      resolve({
        browser: true,
      }),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        exclude: ['**/*.stories.tsx', '**/*.test.tsx'],
      }),
      postcss({
        extract: false, // 不提取CSS到单独文件，让CSS内联到JS中
        modules: true,
        use: ['less'],
        inject: true, // 自动注入CSS到页面
      }),
    ],
    external: ['react', 'react-dom', 'antd'],
  };
});

// 类型定义配置
const dtsConfig = {
  input: 'dist/index.esm.js',
  output: [{ file: 'dist/index.d.ts', format: 'esm' }],
  plugins: [dts()],
  external: [/\.less$/],
};

module.exports = [mainConfig, ...componentConfigs, dtsConfig];