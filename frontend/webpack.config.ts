// noinspection ES6PreferShortImport

import type { Configuration } from "webpack"
import { configWebpack } from "./config/webpack/config.webpack"
import { type buildEnvType, type buildOptionsType } from "./config/webpack/types/config"
import { aliasesFromTsConfig } from "./config/webpack/webpackHelpers/aliasesFromTsConfig.webpack"
import {
	loadEnvLocal,
	readEnvValue,
	resolveDevPort,
	resolveProxyTarget
} from "./config/webpack/webpackHelpers/env.webpack"
import { mainPathsWebpack } from "./config/webpack/webpackHelpers/mainPaths.webpack"
import { compilerOptions } from "./tsconfig.paths.json"

export default (env: buildEnvType): Configuration => {
	const envLocal = loadEnvLocal(__dirname)

	const options: buildOptionsType = {
		paths: mainPathsWebpack(__dirname),
		aliases: aliasesFromTsConfig(compilerOptions, __dirname),
		mode: env.mode,
		isDev: env.mode === "development",
		isAnalyze: env.isAnalyze === "true",
		port: resolveDevPort(readEnvValue(envLocal, "DEV_PORT", "8081")),
		proxyTarget: resolveProxyTarget(
			readEnvValue(envLocal, "DEV_PROXY_TARGET", "http://127.0.0.1:8000")
		),
		project: "frontend"
	}

	return configWebpack(options)
}
