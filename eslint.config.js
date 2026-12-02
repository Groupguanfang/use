import naily from 'naily-eslint-config'

export default naily(
  {
    ignores: ['skills/**'],
    stylistic: { indent: 2 },
  },
  {
    files: ['flclash-override.js'],
    rules: {
      'no-unused-vars': 'off',
      'unused-imports/no-unused-vars': 'off',
    },
  },
)
