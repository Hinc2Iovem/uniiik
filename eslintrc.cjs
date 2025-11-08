const { FlatCompat } = require('@eslint/eslintrc'); 
module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  parser: typeof require.resolve('@typescript-eslint/parser') !== 'undefined'
    ? '@typescript-eslint/parser'
    : undefined,
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
    project: ['./tsconfig.json'], 
  },
  settings: {
    react: { version: 'detect' },
    tailwindcss: {
      callees: ['cn', 'clsx', 'classnames'],
      config: 'tailwind.config.js',
    },
  },
  plugins: [
    'react',
    'react-hooks',
    'tailwindcss',
    'simple-import-sort',
    'unused-imports',
  ],
  extends: [
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
  ].filter(Boolean),
  rules: {
    'no-unused-vars': 'off', 
    'unused-imports/no-unused-imports': 'warn',
    'unused-imports/no-unused-vars': [
      'warn',
      { vars: 'all', varsIgnorePattern: '^_', args: 'after-used', argsIgnorePattern: '^_' },
    ],

    'simple-import-sort/imports': 'warn',
    'simple-import-sort/exports': 'warn',

    'react/react-in-jsx-scope': 'off', 
    'react/jsx-uses-react': 'off',

    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',

    /* --- Tailwind class sanity (auto-fixable order) --- */
    'tailwindcss/classnames-order': 'warn',
    'tailwindcss/no-custom-classname': 'off', 
    'tailwindcss/no-contradicting-classname': 'warn',
  },
  overrides: [
    {
      files: ['**/*.ts', '**/*.tsx'],
      rules: {
        '@typescript-eslint/no-unused-vars': 'off', // we use unused-imports
      },
    },
  ],
  ignorePatterns: [
    'node_modules',
    'dist',
    'build',
    'coverage',
    'vite.config.*',
  ],
};