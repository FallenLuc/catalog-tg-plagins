export const QUERY_KEYS = {
	plugins: {
		list: (search: string, tags: readonly string[]) =>
			["plugins", "list", search, tags] as const,
		byId: (id: string) => ["plugins", id] as const
	},
	tags: {
		all: ["tags"] as const
	}
} as const
