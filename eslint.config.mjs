import pluginPrettier from 'eslint-plugin-prettier';
import eslintConfigNext from 'eslint-config-next/core-web-vitals';

export default [
  { ...eslintConfigNext },
  {
    plugins: {
      prettier: pluginPrettier,
    },
    rules: {
      'prettier/prettier': 'error',
    },
  },
];
