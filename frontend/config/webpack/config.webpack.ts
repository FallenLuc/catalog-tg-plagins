import path from "node:path"
import type { Configuration } from "webpack"
import { devServerWebpack } from "./devServer.webpack"
import { loadersWebpack } from "./loaders.webpack"
import { optimizationWebpack } from "./optimization.webpack"
import { pluginsWebpack } from "./plugins.webpack"
import { resolversWebpack } from "./resolvers.webpack"
import { type buildOptionsType } from "./types/config"

export function configWebpack(options: buildOptionsType): Configuration {
	const { mode, paths, isDev } = options

	return {
		mode,
		entry: paths.entry,
		devtool: isDev ? "eval-source-map" : "hidden-source-map",
		performance: {
			maxEntrypointSize: 1024 * 1024,
			maxAssetSize: 1024 * 1024
		},
		cache: {
			type: "filesystem",
			name: isDev ? "development" : "production",
			buildDependencies: {
				config: [
					__filename,
					__dirname + path.sep,
					path.resolve(__dirname, "..", "..", "webpack.config.ts"),
					path.resolve(__dirname, "..", "..", ".browserslistrc"),
					path.resolve(__dirname, "..", "..", "tsconfig.paths.json"),
					path.resolve(__dirname, "..", "..", "package.json")
				]
			}
		},
		optimization: optimizationWebpack(options),
		devServer: isDev ? devServerWebpack(options) : undefined,
		resolve: resolversWebpack(options),
		output: {
			path: paths.build,
			publicPath: "/",
			filename: "[name].[contenthash].js",
			chunkFilename: "[name].[contenthash].chunk.js",
			clean: true
		},
		plugins: pluginsWebpack(options),
		module: {
			rules: loadersWebpack(options)
		}
	}
}
