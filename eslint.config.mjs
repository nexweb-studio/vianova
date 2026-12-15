const browser = Object.fromEntries(['window', 'document', 'location', 'localStorage', 'structuredClone', 'Image', 'URL', 'Blob', 'FormData', 'crypto', '__FOTOS__'].map((n) => [n, 'readonly']));
export default [{
  files: ['**/*.jsx'],
  languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: browser, parserOptions: { ecmaFeatures: { jsx: true } } },
  rules: {
    'no-undef': 'error', 'no-unreachable': 'error', 'no-dupe-keys': 'error', 'eqeqeq': 'error', 'no-var': 'error', 'prefer-const': 'error',
    'no-constant-binary-expression': 'error', 'no-self-compare': 'error', 'no-duplicate-imports': 'error', 'array-callback-return': 'error',
  },
}];
