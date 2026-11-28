import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReact from "eslint-plugin-react";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

/** @type {import('eslint').Linter.Config[]} */
export default [
  // Recommended base configs
  pluginJs.configs.recommended,
  pluginReact.configs.flat.recommended,

  // JavaScript files
  { files: ["**/*.{js,mjs,cjs,jsx}"] },

  // TypeScript files - use @typescript-eslint parser and recommended rules
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaVersion: 2020,
        sourceType: "module",
        ecmaFeatures: { jsx: true },
      },
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      "no-unused-vars": "off",
      "@typescript-eslint/no-require-imports": "off",
      "react/prop-types": "off",
    },
  },

  // Test files - add Jest globals
  {
    files: [
      "**/__tests__/**/*.{js,ts,tsx}",
      "**/*.test.{js,ts,tsx}",
      "**/*.spec.{js,ts,tsx}",
      "jest.setup.js",
      "__mocks__/**/*.{js,ts}",
    ],
    languageOptions: {
      globals: { ...globals.jest },
    },
  },

  // Shared globals for browser environment
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },

  // React settings
  {
    settings: {
      react: {
        version: "detect",
      },
    },
  },
];
