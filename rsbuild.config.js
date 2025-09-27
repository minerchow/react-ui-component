const { defineConfig } = require('@rsbuild/core');
const { pluginReact } = require('@rsbuild/plugin-react');
const { pluginLess } = require('@rsbuild/plugin-less');
const path = require('path');


module.exports = defineConfig({
  plugins: [pluginReact(), pluginLess()],
  source: {
    entry: {
      index: path.resolve(__dirname, 'src/example/index.tsx'),
    },
  },
  html: {
    template: path.resolve(__dirname, 'src/example/public/index.html'),
  },
  output: {
    distPath: {
      root: 'dist-example',
    },
    assetPrefix: '/',
  },
  server: {
    port: 3002,
  },
  performance: {
    // bundleAnalyze:{
    //   analyzerMode: 'server',
    //   openAnalyzer: false,
    // }
  },
  tools: {
    less: {
      lessOptions: {
        javascriptEnabled: true,
      },
    },
    rspack: {
      resolve: {
        alias: {
          'react-ui-component-library': path.resolve(__dirname, 'src'),
        },
      },
      module: {
        rules: [
          {
            test: /\.m?tsx?$/,
            include: [/node_modules\/antd/, /dist/],
            use: [
              {
                loader: 'babel-loader',
                options: {
                  plugins: [
                    [
                      'import',
                      {
                        libraryName: 'antd',
                        libraryDirectory: 'es',
                        style: true,
                      },
                      'antd'
                    ],
                    [
                      'import',
                      {
                        libraryName: 'react-ui-component-library',
                        libraryDirectory: 'dist',
                        style: true,
                      },
                      'react-ui-component-library'
                    ]
                  ]
                }
              }
            ]
          }
        ]
      },
    },
  },
});