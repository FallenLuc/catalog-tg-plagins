export const QUERY_KEYS = {
	session: {
		all: ["session"] as const
	},
	plugins: {
		list: (search: string, tags: readonly string[], page: number) =>
			["plugins", "list", search, tags, page] as const,
		byId: (id: string) => ["plugins", id] as const
	},
	tags: {
		all: ["tags"] as const
	}
} as const
