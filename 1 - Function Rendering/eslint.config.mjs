// @ts-check
/**
 * ESLint flat configuration for Function Rendering.
 * Uses typescript-eslint with rules aligned to the
 * Google TypeScript and JavaScript style guides.
 *
 * @see https://typescript-eslint.io/
 * @see https://google.github.io/styleguide/tsguide.html
 * @see https://google.github.io/styleguide/jsguide.html
 */

import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  // Base recommended rule sets
  eslint.configs.recommended,
  tseslint.configs.recommended,

  // Project-wide ignores
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'public/**',
      'src/__tests__/**',
    ],
  },

  // TypeScript source overrides
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parserOptions: {
        project: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Google style: type safety
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': [
        'warn',
        { allowExpressions: true, allowTypedFunctionExpressions: true },
      ],
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // Google style: language features
      'prefer-const': 'error',
      'no-var': 'error',
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'multi-line', 'consistent'],

      // Google style: formatting
      'semi': ['error', 'always'],
      'quotes': ['error', 'single', { avoidEscape: true }],
      'no-trailing-spaces': 'error',
      'eol-last': ['error', 'always'],

      // Best practices
      'no-console': 'warn',
    },
  },
);
