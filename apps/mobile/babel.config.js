module.exports = function (api) {
  api.cache(true);

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        '@tamagui/babel-plugin',
        {
          components: ['tamagui', '@galspot/design-system'],
          config: '../../packages/design-system/src/index.tsx',
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
