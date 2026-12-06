import js from "@eslint/js"
import eslintReact from "@eslint-react/eslint-plugin"
import reactHooks from "eslint-plugin-react-hooks"
import jestDom from "eslint-plugin-jest-dom"
import storybook from "eslint-plugin-storybook"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import prettier from "eslint-config-prettier"

export default tseslint.config(
	// Replaces .eslintignore
	{
		ignores: [
			"build/**",
			"coverage/**",
			"storybook-static/**",
			"reports/**",
			"backend/**",
			".dependency-cruiser.js",
			".lintstagedrc.js",
			".stylelintrc.js",
			"eslint.config.mjs",
			"src/dev/**",
			"scripts/**"
		]
	},

	// eslint:recommended
	js.configs.recommended,

	// plugin:@typescript-eslint/strict + stylistic
	...tseslint.configs.strict,
	...tseslint.configs.stylistic,

	// @eslint-react/recommended-typescript (replaces plugin:react/recommended)
	eslintReact.configs["recommended-typescript"],

	// React Compiler rules (official react-hooks plugin, "recommended-latest")
	reactHooks.configs.flat["recommended-latest"],

	// plugin:jest-dom/recommended
	jestDom.configs["flat/recommended"],

	// plugin:storybook/recommended
	...storybook.configs["flat/recommended"],

	// Custom: globals + rule overrides
	{
		files: ["**/*.{ts,tsx}"],
		languageOptions: {
			globals: {
				__IS_DEV__: "readonly",
				__IS_ANALYZE__: "readonly",
				__API_URL__: "readonly",
				__PROJECT__: "readonly"
			}
		},
		plugins: {
			"react-refresh": reactRefresh
		},
		rules: {
			// react-hooks is the canonical compiler/hooks linter; disable the
			// overlapping @eslint-react rules to avoid double-reporting.
			"@eslint-react/rules-of-hooks": "off",
			"@eslint-react/exhaustive-deps": "off",
			"@eslint-react/use-memo": "off",
			"@eslint-react/purity": "off",
			"@eslint-react/set-state-in-render": "off",
			"@eslint-react/set-state-in-effect": "off",
			"@eslint-react/static-components": "off",
			"@eslint-react/unsupported-syntax": "off",
			"@eslint-react/error-boundaries": "off",

			// Keep exhaustive-deps at error severity (preset defaults to warn)
			"react-hooks/exhaustive-deps": "error",

			"@typescript-eslint/consistent-type-imports": "error",
			"react-refresh/only-export-components": "error",
			"@typescript-eslint/prefer-nullish-coalescing": "off",
			"@typescript-eslint/strict-boolean-expressions": "off",
			"@typescript-eslint/consistent-type-definitions": ["error", "type"],
			"@typescript-eslint/naming-convention": "off",
			"@typescript-eslint/ban-ts-comment": "off",
			"@typescript-eslint/no-explicit-any": "off",
			"@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
			"no-console": ["warn"],
			"@typescript-eslint/no-invalid-void-type": "off"
		}
	},

	// eslint-config-prettier must be last to turn off conflicting formatting rules
	prettier
)
