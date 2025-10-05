import globals from "globals";
import pluginJs from "@eslint/js";
import jest from "eslint-plugin-jest";

export default [
  // Базовая конфигурация для всех JS-файлов
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,  // Глобальные переменные Node.js (process, console и т.д.)
      },
    },
  },
  
  // Рекомендуемые правила ESLint
  pluginJs.configs.recommended,
  
  // Конфигурация для тестовых файлов
  {
    files: ["**/__tests__/**/*.js", "**/*.test.js", "**/*.spec.js"],
    ...jest.configs["flat/recommended"],
    languageOptions: {
      globals: {
        ...globals.jest,  // Глобальные переменные Jest (describe, test, expect и т.д.)
      },
    },
    plugins: {
      jest,
    },
  },
];
