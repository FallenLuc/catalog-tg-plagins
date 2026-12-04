import { type RuleSetRule } from "webpack"

export const svgrLoaders = (): RuleSetRule[] => {
	const svgrComponent: RuleSetRule = {
		test: /\.svg$/i,
		issuer: /\.[jt]sx?$/,
		resourceQuery: { not: /url/ },
		use: [
			{
				loader: "@svgr/webpack",
				options: {
					icon: true,
					svgoConfig: {
						plugins: [
							{
								name: "convertColors",
								params: {
									currentColor: true
								}
							}
						]
					}
				}
			}
		]
	}

	const svgAsset: RuleSetRule = {
		test: /\.svg$/i,
		type: "asset/resource",
		generator: {
			filename: "assets/[name].[contenthash:8][ext]"
		}
	}

	return [{ oneOf: [svgrComponent, svgAsset] }]
}
