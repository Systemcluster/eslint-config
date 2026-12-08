import eslintConfigEslintJs from '@eslint/js'
import eslintPluginDepend from 'eslint-plugin-depend'
import eslintPluginImport from 'eslint-plugin-import-x'
import eslintPluginUnicorn from 'eslint-plugin-unicorn'

import globals from 'globals'

/** @type import('eslint').Linter.Config */
const base = {
    files: ['**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,astro,vue}'],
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
    plugins: {
        'unicorn': eslintPluginUnicorn,
        'import-x': eslintPluginImport,
        'depend': eslintPluginDepend,
    },
    languageOptions: {
        parserOptions: {
            projectService: true,
            ecmaVersion: 'latest',
            ecmaFeatures: {
                jsx: true,
            },
            sourceType: 'module',
        },
        globals: {
            ...globals.es2026,
        },
    },
    settings: {},
    linterOptions: {
        reportUnusedDisableDirectives: 'warn',
    },
    rules: {
        ...eslintConfigEslintJs.configs['recommended'].rules,
        ...eslintPluginUnicorn.configs['recommended'].rules,
        ...eslintPluginImport.configs['recommended'].rules,
        ...eslintPluginDepend.configs['recommended'].rules,
        'max-len': ['warn', { code: 135 }],
        'eqeqeq': ['warn', 'always', { null: 'ignore' }],
        'func-style': ['warn', 'expression'],
        'guard-for-in': 'warn',
        'radix': 'warn',
        'prefer-arrow-callback': 'warn',
        'require-atomic-updates': ['warn', { allowProperties: false }],
        'require-unicode-regexp': 'warn',
        'prefer-const': 'warn',
        'prefer-object-has-own': 'warn',
        'no-void': ['warn', { allowAsStatement: true }],
        'no-return-assign': 'warn',
        'no-return-await': 'warn',
        'no-console': 'off',
        'no-undef': 'off',
        'no-unused-private-class-members': 'warn',
        'unicorn/consistent-class-member-order': 'off',
        'unicorn/consistent-boolean-name': 'off',
        'unicorn/consistent-function-scoping': 'off',
        'unicorn/filename-case': 'off',
        'unicorn/import-style': 'off',
        'unicorn/default-export-style': 'off',
        'unicorn/name-replacements': 'off',
        'unicorn/prevent-abbreviations': 'off',
        'unicorn/max-nested-calls': 'off',
        'unicorn/no-await-expression-member': 'off',
        'unicorn/no-array-reduce': 'off',
        'unicorn/no-array-callback-reference': 'off',
        'unicorn/no-break-in-nested-loop': 'off',
        'unicorn/no-global-object-property-assignment': 'off',
        'unicorn/no-null': 'off',
        'unicorn/no-zero-fractions': 'off',
        'unicorn/no-negated-condition': 'off',
        'unicorn/no-top-level-side-effects': 'off',
        'unicorn/no-unnecessary-polyfills': 'off',
        'unicorn/no-unnecessary-global-this': 'off',
        'unicorn/no-unnecessary-splice': 'off',
        'unicorn/no-useless-undefined': 'off',
        'unicorn/number-literal-case': 'off',
        'unicorn/prefer-else-if': 'off',
        'unicorn/prefer-export-from': 'off',
        'unicorn/prefer-add-event-listener': 'off',
        'unicorn/prefer-iterator-to-array-at-end': 'off',
        'unicorn/single-line-block-comment-style': 'off',
        'import-x/order': ['warn', { 'newlines-between': 'always-and-inside-groups' }],
        'import-x/named': 'off',
        'import-x/newline-after-import': 'warn',
        'import-x/no-cycle': 'off',
        'import-x/no-unresolved': 'off',
        'import-x/no-unused-modules': 'off',
        'import-x/no-named-as-default': 'off',
        'import-x/no-named-as-default-member': 'off',
    },
}

export default base
