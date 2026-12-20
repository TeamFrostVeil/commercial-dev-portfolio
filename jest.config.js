// jest.config.js
module.exports = {
    preset: "ts-jest",
    testEnvironment: "jsdom",
    testMatch: ["**/?(*.)+(spec|test).[tj]s?(x)"],
    testPathIgnorePatterns: ["/node_modules/", "<rootDir>/e2e/"],
    setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        "\\.(png|jpe?g|gif|svg)$": "<rootDir>/__mocks__/imageStub.js",
    },

    // Coverage is collected by `npm run test:coverage`, not on every `npm test` run.
    coverageDirectory: "coverage",
    coverageReporters: ["text", "lcov"],
    collectCoverageFrom: [
        "src/app/*.{ts,tsx}",
        "src/proxy.ts",
        "src/app/_components/**/*.{ts,tsx}",
        "src/app/_utilities/**/*.{ts,tsx}",
        "src/app/_features/**/*.{ts,tsx}",
        "!**/node_modules/**",
    ],
    moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
    transform: {
        // isolatedModules is set in tsconfig.jest.json.
        "^.+\\.(ts|tsx)$": ["ts-jest", {tsconfig: "tsconfig.jest.json"}],
    },
    coverageThreshold: {
        global: {
            statements: 80,
            branches: 75,
            lines: 80,
            functions: 80,
        },
    },
};
