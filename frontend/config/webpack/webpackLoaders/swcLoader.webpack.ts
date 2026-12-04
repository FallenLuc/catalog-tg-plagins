import { type RuleSetRule } from "webpack"
import { type buildOptionsType } from "../types/config"
import { getBrowserslistQueries } from "../webpackHelpers/browserslist.webpack"

type swcSyntax = "typescript" | "ecmascript"

function swcRule(
	isDev: boolean,
	targets: string,
	test: RegExp,
	syntax: swcSyntax,
	withJsx: boolean
): RuleSetRule {
	return {
		test,
		exclude: /node_modules/,
		use: {
			loader: "swc-loader",
			options: {
				jsc: {
					parser: {
						syntax,
						...(syntax === "typescript" ? { tsx: withJsx } : { jsx: withJsx })
					},
					transform: {
						react: {
							runtime: "automatic",
							development: isDev,
							refresh: isDev
						},
						reactCompiler: { isDev }
					}
				},
				env: {
					targets
				},
				module: {
					type: "es6"
				}
			}
		}
	}
}

export function swcLoaders({ isDev }: buildOptionsType): RuleSetRule[] {
	const targets = getBrowserslistQueries().join(", ")

	return [
		swcRule(isDev, targets, /\.tsx$/, "typescript", true),
		swcRule(isDev, targets, /\.ts$/, "typescript", false),
		swcRule(isDev, targets, /\.jsx$/, "ecmascript", true),
		swcRule(isDev, targets, /\.js$/, "ecmascript", false)
	]
}
