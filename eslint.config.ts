import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import oxlint from 'eslint-plugin-oxlint';

const eslintConfig = [
  ...oxlint.configs['flat/recommended'],
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      "no-console": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "react-hooks/exhaustive-deps": "off",
    },
  },
];

export default eslintConfig;
