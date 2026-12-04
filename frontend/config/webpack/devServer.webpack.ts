import { type Configuration as DevServerConfiguration } from "webpack-dev-server"
import { type buildOptionsType } from "./types/config"

export function devServerWebpack({
	port = 8081,
	proxyTarget = "http://127.0.0.1:8000"
}: buildOptionsType): DevServerConfiguration {
	return {
		port,
		historyApiFallback: true,
		hot: true,
		client: {
			overlay: false
		},
		proxy: [
			{
				context: ["/api", "/media"],
				target: proxyTarget,
				changeOrigin: true
			}
		]
	}
}
