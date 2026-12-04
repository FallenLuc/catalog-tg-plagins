export type buildMode = "production" | "development"

export type buildPathsType = {
	entry: string
	build: string
	html: string
	src: string
	reports: string
}

export type buildEnvType = {
	mode: buildMode
	isAnalyze?: boolean | "true" | "false"
}

export type buildOptionsType = {
	mode?: buildMode
	paths: buildPathsType
	port?: number
	proxyTarget?: string
	aliases: Record<string, string>
	isDev: boolean
	isAnalyze?: boolean
	project?: "frontend" | "storybook" | "jest"
}
