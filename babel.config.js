module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@ui': './src/shared/ui',
          '@api': './src/shared/api',
          '@hooks': './src/shared/hooks',
          '@typings': './src/shared/types',
          '@utils': './src/shared/utils',
        },
        extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
      },
    ],
  ],
};
