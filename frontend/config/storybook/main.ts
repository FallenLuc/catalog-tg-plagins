import type { StorybookConfig } from "@storybook/react-webpack5"
import { webpackStorybookConfig } from "./webpackStorybook.config.ts"

const config: StorybookConfig = {
	stories: ["../../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
	staticDirs: ["../../public"],
	addons: ["@storybook/addon-webpack5-compiler-swc", "@chromatic-com/storybook"],
	framework: {
		name: "@storybook/react-webpack5",
		options: {}
	},
	swc: () => ({
		jsc: {
			transform: {
				react: {
					runtime: "automatic"
				}
			}
		}
	}),
	docs: {},
	webpackFinal: async config => webpackStorybookConfig(config)
}
export default config
