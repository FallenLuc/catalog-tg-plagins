import { readFileSync } from "node:fs"
import path from "node:path"
import type { Configuration, RuleSetRule } from "webpack"
import webpack from "webpack"

const { DefinePlugin } = webpack

type AliasMap = Record<string, string>

/**
 * Собирает webpack-алиасы из tsconfig.paths.json (аналог `aliasesFromTsConfig`,
 * но самодостаточный: не тянет shared-хелперы приложения, которые грузятся как CJS).
 */
const aliasesFromTsConfig = (configPath: string): AliasMap => {
	const raw = readFileSync(configPath, "utf-8")
	const parsed = JSON.parse(raw) as {
		compilerOptions?: { paths?: Record<string, string[]> }
	}
	const paths = parsed.compilerOptions?.paths ?? {}

	return Object.entries(paths).reduce<AliasMap>((aliases, [key, targets]) => {
		const alias = key.replace("/*", "")
		const target = targets[0]?.replace("*", "")

		if (target) {
			aliases[alias] = path.resolve(path.dirname(configPath), target)
		}

		return aliases
	}, {})
}

const sassLoader = (): RuleSetRule => ({
	test: /\.s[ac]ss$/i,
	use: [
		"style-loader",
		{
			loader: "css-loader",
			options: {
				modules: {
					auto: /\.module\.(scss|sass)$/i,
					localIdentName: "[local]__[sha1:hash:hex:10]",
					exportLocalsConvention: "camelCase",
					namedExport: false
				}
			}
		},
		{
			loader: "sass-loader",
			options: {
				api: "modern-compiler"
			}
		}
	]
})

export const webpackStorybookConfig = (config: Configuration): Configuration => {
	const baseUrl = path.resolve(import.meta.dirname, "..", "..")

	if (config.resolve) {
		config.resolve = {
			...config.resolve,
			alias: aliasesFromTsConfig(path.resolve(baseUrl, "tsconfig.paths.json")),
			mainFiles: ["index"],
			modules: [path.resolve(baseUrl, "src"), "node_modules"],
			extensions: [".tsx", ".ts", ".js", ".jsx"]
		}
	}

	if (config.plugins) {
		config.plugins.push(
			new DefinePlugin({
				__IS_DEV__: JSON.stringify(true),
				__API_URL__: JSON.stringify("/"),
				__PROJECT__: JSON.stringify("storybook")
			})
		)
	}

	if (config.module?.rules) {
		config.module.rules = [...config.module.rules, sassLoader()]
	}

	return config
}
