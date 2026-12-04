import { type RuleSetRule } from "webpack"

/**
 * Шрифты, растровые изображения и текстовые файлы — как ресурсы (`asset/resource`),
 * вместо удалённого `file-loader`.
 */
export const assetsLoader = (): RuleSetRule => ({
	test: /\.(png|jpe?g|gif|woff2?|eot|ttf|otf|txt)$/i,
	type: "asset/resource",
	generator: {
		filename: "assets/[name].[contenthash:8][ext]"
	}
})
