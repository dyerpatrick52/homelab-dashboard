import { defineConfig, globalIgnores } from "eslint/config";
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";
import prettier from "eslint-config-prettier/flat";

export default defineConfig(
    globalIgnores(["**/dist/", "**/coverage/"]),

    eslint.configs.recommended,

    tseslint.configs.recommendedTypeChecked,

    {
    languageOptions: {
        parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        },
    },
    },

    { files: ["apps/api/**"], languageOptions: { globals: globals.node } },
    { files: ["apps/web/**"], languageOptions: { globals: globals.browser } },
    { files: ["*.{js,mjs,cjs}"], languageOptions: { globals: globals.node } },

    { files: ["**/*.{js,mjs,cjs}"], extends: [tseslint.configs.disableTypeChecked] },

    prettier,
);