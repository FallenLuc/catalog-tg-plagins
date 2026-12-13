export type PluginImage = {
	id: string
	url: string
}

export type PluginTag = {
	id: string
	text: string
}

export type Plugin = {
	id: string
	name: string
	description: string
	external_url: string | null
	price: string | null
	tags: PluginTag[]
	images: PluginImage[]
}
