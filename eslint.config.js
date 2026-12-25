import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tseslint from 'typescript-eslint';

// simple-import-sort marks type imports with \u0000 at the end and
// style imports (import './x.css') with \u0000 at the start
const importGroups = [
    // 1. React
    ['^react(-dom)?(/.*)?\\u0000?$'],
    // 2. External packages
    ['^@?\\w'],
    // 3. Internal: pages, then components/hooks/data, types, styles
    [
        '^\\.{1,2}/([^\\u0000]*/)?pages(/[^\\u0000]*)?$',
        '^\\.',
        '^\\..*\\u0000$',
        '^\\u0000\\..*\\.css$',
    ],
];

export default defineConfig(
    { ignores: ['build', 'node_modules'] },
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        plugins: {
            '@typescript-eslint': tseslint.plugin,
            'react-hooks': reactHooks,
            'simple-import-sort': simpleImportSort,
        },
        rules: {
            'simple-import-sort/imports': ['error', { groups: importGroups }],
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/consistent-type-imports': 'error',
            '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
        },
    },
    {
        files: ['**/*.tsx'],
        rules: {
            'no-restricted-syntax': ['error', {
                selector: 'TSTypeAliasDeclaration, TSInterfaceDeclaration',
                message: 'Declare types in a types.ts file, not in .tsx files.',
            }],
        },
    },
);
