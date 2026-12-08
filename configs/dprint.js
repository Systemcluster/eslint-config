import eslintConfigPrettier from 'eslint-config-prettier'

/** @type import('eslint').Linter.Config */
const dprint = {
    files: ['**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx}'],
    ignores: [
        '**/node_modules/**/*',
        '**/build/**/*',
        '**/coverage/**/*',
        '**/dist/**/*',
        '**/.next/**/*',
        '**/styled-system/**/*',
        '**/styles/system/**/*',
        '**/*.d.{ts,cts,mts}',
    ],
    rules: {
        ...eslintConfigPrettier.rules,
        'import-x/order': 'off',
    },
}

export default dprint
