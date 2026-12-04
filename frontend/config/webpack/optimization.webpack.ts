import browserslist from "browserslist"
import CssMinimizerPlugin from "css-minimizer-webpack-plugin"
import { browserslistToTargets } from "lightningcss"
import TerserPlugin from "terser-webpack-plugin"
import type { Configuration } from "webpack"
import { type buildOptionsType } from "./types/config"
import { getBrowserslistQueries } from "./webpackHelpers/browserslist.webpack"

export function optimizationWebpack({ isDev }: buildOptionsType): Configuration["optimization"] {
	return {
		minimize: !isDev,
		minimizer: [
			new CssMinimizerPlugin({
				minify: CssMinimizerPlugin.lightningCssMinify,
				minimizerOptions: {
					targets: browserslistToTargets(browserslist(getBrowserslistQueries()))
				}
			}),
			new TerserPlugin({
				extractComments: true
			})
		],
		splitChunks: {
			chunks: "all"
		},
		runtimeChunk: "single"
	}
}
