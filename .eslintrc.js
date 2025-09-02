module.exports = {
  root: true,
  env: {
    node: true,
    es6: true,
  },
  parserOptions: {
    ecmaVersion: 2021,
  },
  extends: ['eslint:recommended', 'prettier'],
  ignorePatterns: ['node_modules', 'dist', 'build'],
  rules: {
    'no-console': 'warn',
  },
}
