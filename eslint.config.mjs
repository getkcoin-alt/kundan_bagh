// Recommended flat configuration from https://typescript-eslint.io/getting-started/.
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores([
    "node_modules/**",
    "dist/**",
    ".next/**",
    ".vinext/**",
    ".wrangler/**",
    ".sites-runtime/**",
    ".vercel/**",
    "out/**",
    "coverage/**",
    "outputs/**",
    "work/**",
    "next-env.d.ts",
  ]),
  {
    files: ["**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    // Starter installers intentionally tolerate failed optional cache/lock cleanup.
    // Keep application error handling subject to the normal no-empty rule.
    files: ["scripts/npm-install.mjs", "scripts/pnpm-install.mjs"],
    rules: { "no-empty": ["error", { allowEmptyCatch: true }] },
  },
);
