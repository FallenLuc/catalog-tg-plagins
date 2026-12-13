export type PluginImageDto = {
	id: number
	url: string
}

export type PluginTagDto = {
	id: number
	text: string
}

export type PluginDto = {
	id: number
	name: string
	description: string
	external_url: string | null
	price: string | null
	tags: PluginTagDto[]
	images: PluginImageDto[]
}

export type PluginListDto = {
	items: PluginDto[]
	page: number
	page_size: number
	total: number
}
