import { createRequire } from "node:module"
import { type JestConfigWithTsJest, pathsToModuleNameMapper } from "ts-jest"

type TsconfigPaths = {
	compilerOptions: {
		baseUrl: string
		paths: Record<string, string[]>
	}
}

const require = createRequire(import.meta.url)
const { compilerOptions } = require("../../tsconfig.paths.json") as TsconfigPaths

const config: JestConfigWithTsJest = {
	clearMocks: true,
	collectCoverage: true,
	coverageDirectory: "coverage",
	collectCoverageFrom: [
		"src/**/model/helpers/**/*.{ts,tsx}",
		"src/**/model/slice/**/*.{ts,tsx}",
		"src/**/model/selectors/**/*.{ts,tsx}",
		"src/**/model/hooks/**/*.{ts,tsx}",
		"src/**/api/**/*.{ts,tsx}",
		"src/**/config/**/helpers/**/*.{ts,tsx}",
		"src/**/lib/helpers/**/*.{ts,tsx}"
	],
	coverageThreshold: {
		global: {
			branches: 85,
			functions: 90,
			lines: 90,
			statements: 90
		}
	},
	moduleFileExtensions: ["js", "mjs", "cjs", "jsx", "ts", "tsx", "json", "node"],
	coveragePathIgnorePatterns: ["/node_modules/", "/mocks/", "/index.ts"],
	testEnvironment: "jsdom",
	rootDir: "../../",
	roots: ["<rootDir>"],
	setupFilesAfterEnv: ["<rootDir>/config/jest/jest.setup.ts"],
	transform: {
		"^.+\\.(ts|tsx|js|jsx)$": [
			"ts-jest",
			{
				tsconfig: "<rootDir>/tsconfig.json",
				isolatedModules: true
			}
		]
	},
	moduleDirectories: ["node_modules", "<rootDir>"],
	modulePaths: [compilerOptions.baseUrl],
	testMatch: ["<rootDir>src/**/*(*.)@(spec|test).[tj]s?(x)"],
	moduleNameMapper: {
		"\\.svg$": "<rootDir>/config/jest/mocks/jestSvg.mock.tsx",
		"(\\.jpg|\\.png)$": "<rootDir>/config/jest/mocks/jestImage.mock.tsx",
		"^virtua$": "<rootDir>/config/jest/mocks/jestVirtua.mock.tsx",
		"\\.(s?css|less)$": "identity-obj-proxy",
		...pathsToModuleNameMapper(compilerOptions.paths, {
			prefix: "<rootDir>/"
		})
	},
	globals: {
		__IS_DEV__: true,
		__API_URL__: "",
		__PROJECT__: "jest"
	},
	reporters: [
		"default",
		[
			"jest-html-reporters",
			{
				publicPath: "<rootDir>/reports/tests",
				filename: "reportUnitTests.html",
				inlineSource: true,
				openReport: false,
				darkTheme: true
			}
		]
	]
}

export default config
