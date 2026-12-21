import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default {
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  webpackFinal: async config => {
    const fileLoaderRule = config.module.rules.find(rule => {
      return !Array.isArray(rule.test) && rule.test.test('.svg')
    })
    if (fileLoaderRule) {
      fileLoaderRule.exclude = path.resolve(__dirname, '../src/assets')
    }

    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            ref: true,
          },
        },
      ],
    })

    config.module.rules.push({
      test: /\.mjs$/,
      include: /node_modules/,
      type: 'javascript/auto',
    })

    config.module.rules.push({
      test: /\.(woff|woff2|eot|ttf|otf)$/i,
      use: 'file-loader',
    })

    config.module.rules.push({
      test: /\.(png|jpe?g|gif)$/i,
      use: [{ loader: 'file-loader', options: { name: '[path][name].[ext]' } }],
    })

    return {
      ...config,
      resolve: {
        ...config.resolve,
        alias: {
          ...config.resolve.alias,
        },
      },
    }
  },
  stories: ['../src/**/*.stories.@(ts|tsx|js|jsx)'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-links',
    '@storybook/addon-webpack5-compiler-babel',
  ],
  typescript: {
    check: true,
  },
}
