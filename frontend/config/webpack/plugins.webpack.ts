import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin"
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin"
import HtmlWebpackPlugin from "html-webpack-plugin"
import MiniCssExtractPlugin from "mini-css-extract-plugin"
import path from "node:path"
import { DefinePlugin, type WebpackPluginInstance } from "webpack"
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer"
import { type buildOptionsType } from "./types/config"

export function pluginsWebpack({
	paths,
	isDev,
	isAnalyze,
	project = "frontend"
}: buildOptionsType): WebpackPluginInstance[] {
	const plugins: WebpackPluginInstance[] = [
		new HtmlWebpackPlugin({
			template: paths.html
		}),
		new DefinePlugin({
			__IS_DEV__: JSON.stringify(isDev),
			__IS_ANALYZE__: JSON.stringify(isAnalyze),
			__API_URL__: JSON.stringify("/"),
			__PROJECT__: JSON.stringify(project)
		})
	]

	if (isDev) {
		plugins.push(
			new ReactRefreshWebpackPlugin({
				overlay: false
			}),
			new ForkTsCheckerWebpackPlugin({
				typescript: {
					diagnosticOptions: {
						semantic: true,
						syntactic: true
					}
				}
			})
		)
	} else {
		plugins.push(
			new MiniCssExtractPlugin({
				filename: "css/[name].[contenthash:8].css",
				chunkFilename: "css/[name].[contenthash:8].css"
			})
		)
	}

	if (isAnalyze) {
		plugins.push(
			new BundleAnalyzerPlugin({
				analyzerMode: "static",
				openAnalyzer: false,
				reportFilename: path.join(paths.reports, "bundle-analyzer.html"),
				reportTitle: "Catalog plugins — bundle report",
				generateStatsFile: false
			})
		)
	}

	return plugins
}
