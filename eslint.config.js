import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import react from 'eslint-plugin-react';
import importPlugin from 'eslint-plugin-import';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist'] },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      react,
      import: importPlugin,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,

      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true },
      ],

      'react/jsx-no-target-blank': 'off',
      'react/prop-types': 'off',

      quotes: 'off',

      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['error'],

      semi: 'off',
      'no-var': ['error'],

      'jsx-quotes': 'off',
      'react/jsx-indent': 'off',
      'react/jsx-indent-props': 'off',
      'react/jsx-max-props-per-line': 'off',
      'react/jsx-first-prop-new-line': ['warn', 'multiline'],
      'react/jsx-closing-bracket-location': ['warn', 'tag-aligned'],

      'no-multiple-empty-lines': ['warn', { max: 2, maxEOF: 0, maxBOF: 0 }],

      'import/order': 'off',
      'import/newline-after-import': 'off',
    },
  },
];
