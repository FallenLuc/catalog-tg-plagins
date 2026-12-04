import { resolversWebpack } from "../webpack/resolvers.webpack"
import { type buildOptionsType } from "../webpack/types/config"
import { aliasesFromTsConfig } from "../webpack/webpackHelpers/aliasesFromTsConfig.webpack"
import { mainPathsWebpack } from "../webpack/webpackHelpers/mainPaths.webpack"
import { sassLoader } from "../webpack/webpackLoaders/sassLoader.webpack"
import { svgrLoaders } from "../webpack/webpackLoaders/svgrLoaders.webpack"
import path from "node:path"
import { type Configuration, DefinePlugin, type RuleSetRule } from "webpack"
import { compilerOptions } from "../../tsconfig.paths.json"

export const webpackStorybookConfig = (config: Configuration): Configuration => {
	const baseUrl = path.resolve(__dirname, "..", "..")

	const options: buildOptionsType = {
		paths: mainPathsWebpack(baseUrl),
		aliases: aliasesFromTsConfig(compilerOptions, baseUrl),
		isDev: true,
		project: "storybook"
	}

	if (config.resolve) {
		config.resolve = {
			...config.resolve,
			...resolversWebpack(options)
		}
	}

	if (config.plugins) {
		config.plugins.push(
			new DefinePlugin({
				__IS_DEV__: JSON.stringify(options.isDev),
				__API_URL__: JSON.stringify("/"),
				__PROJECT__: JSON.stringify(options.project)
			})
		)
	}

	if (config.module?.rules) {
		config.module.rules = config.module.rules.map(
			(rule: false | "" | 0 | "..." | RuleSetRule | null | undefined) => {
				if (rule && rule !== "..." && typeof rule === "object" && rule.test) {
					if (rule.test.toString().includes("svg")) {
						return { ...rule, exclude: /\.svg$/i }
					}
				}

				return rule
			}
		)

		config.module.rules = [...config.module.rules, ...svgrLoaders()]
		config.module.rules = [...config.module.rules, sassLoader(options)]
	}

	return config
}
