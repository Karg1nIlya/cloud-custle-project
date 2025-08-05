import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname
});

const eslintConfig = [
    ...compat.config({
        extends: [
            "next",
            "next/core-web-vitals",
            "next/typescript",
            "plugin:@typescript-eslint/recommended",
            "plugin:react/recommended",
            "plugin:prettier/recommended"
        ],
        ignorePatterns: [
            "temp.js",
            ".next/*",
            "config/*",
            "node_modules/",
            ".prettierrc",
            ".eslintrc.json"
        ],
        rules: {
            "react/no-unescaped-entities": "off",
            "@next/next/no-page-custom-font": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": "warn",
            "prettier/prettier": [
                "warn",
                {
                    endOfLine: "auto"
                }
            ],
            "@next/next/no-img-element": "off",
            "react/react-in-jsx-scope": "off",
            quotes: [
                "warn",
                "double",
                { allowTemplateLiterals: true, avoidEscape: true }
            ]
        }
    })
];

export default eslintConfig;
