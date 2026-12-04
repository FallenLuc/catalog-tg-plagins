import { type RuleSetRule } from "webpack"
import { type buildOptionsType } from "./types/config"
import { assetsLoader } from "./webpackLoaders/assetsLoader.webpack"
import { cssLoader } from "./webpackLoaders/cssLoader.webpack"
import { sassLoader } from "./webpackLoaders/sassLoader.webpack"
import { svgrLoaders } from "./webpackLoaders/svgrLoaders.webpack"
import { swcLoaders } from "./webpackLoaders/swcLoader.webpack"

export function loadersWebpack(options: buildOptionsType): RuleSetRule[] {
	return [
		...swcLoaders(options),
		cssLoader(options),
		sassLoader(options),
		assetsLoader(),
		...svgrLoaders()
	]
}
