import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
    ...nextCoreWebVitals,
    ...nextTypeScript,
    {
        // The 7 `any` uses in models, nav props and test mocks need real image and
        // icon types plus changes to optional-prop call sites and test fixtures.
        // That is code cleanup (#370), so the rule reports warnings until then.
        rules: {
            "@typescript-eslint/no-explicit-any": "warn",
        },
    },
    globalIgnores([
        ".next/**",
        "out/**",
        "build/**",
        "coverage/**",
        "next-env.d.ts",
    ]),
]);
