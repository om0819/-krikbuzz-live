import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";

// Lints the Node packages (api, shared). The web app has its own Next.js-aware config.
export default tseslint.config(
  {
    ignores: ["**/node_modules/**", "**/dist/**", "apps/web/**", "infrastructure/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,mts,js,mjs}"],
    languageOptions: {
      globals: globals.node,
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
);
