export const QUERY_KEYS = {
	session: {
		all: ["session"] as const
	},
	plugins: {
		all: ["plugins"] as const,
		list: (search: string, tags: readonly string[], page: number) =>
			["plugins", "list", search, tags, page] as const,
		byId: (id: string) => ["plugins", id] as const
	},
	tags: {
		all: ["tags"] as const
	},
	adminTags: {
		byId: (id: string) => ["admin-tags", id] as const
	}
} as const
