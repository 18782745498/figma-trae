export default {
  root: true,
  extends: ['stylelint-config-standard', 'stylelint-config-standard-scss'],
  overrides: [
    {
      customSyntax: 'postcss-scss',
      extends: ['stylelint-config-recommended-scss'],
      files: ['*.scss', '**/*.scss'],
    },
  ],
  rules: {
    'at-rule-no-deprecated': null,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'extends',
          'ignores',
          'include',
          'mixin',
          'if',
          'else',
          'media',
          'for',
          'at-root',
          'tailwind',
          'apply',
          'variants',
          'responsive',
          'screen',
          'function',
          'each',
          'use',
          'forward',
          'return',
        ],
      },
    ],
  },
};
