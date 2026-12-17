export const API_BASE_URL = "/api"

export const REQUEST_PATHS = {
	health: "/health",
	auth: {
		login: "/auth/login",
		logout: "/auth/logout",
		session: "/auth/session"
	},
	plugins: {
		list: "/plugins",
		create: "/plugins",
		byId: (id: string) => `/plugins/${id}` as const
	},
	tags: {
		list: "/tags"
	},
	adminTags: {
		create: "/admin/tags",
		byId: (id: string) => `/admin/tags/${id}` as const
	}
} as const

type PathValues<T> =
	T extends string ? T
	: T extends (...args: infer _Args) => infer Result ? Extract<Result, string>
	: T extends object ? { [K in keyof T]: PathValues<T[K]> }[keyof T]
	: never

export type RequestPath = PathValues<typeof REQUEST_PATHS>
