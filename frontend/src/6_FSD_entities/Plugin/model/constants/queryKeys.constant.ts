export const QUERY_KEYS = {
	plugins: {
		all: ["plugins"] as const,
		byId: (id: string) => ["plugins", id] as const
	}
} as const
