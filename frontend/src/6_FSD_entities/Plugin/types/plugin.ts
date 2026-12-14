import type { TagType } from "@entities/Tag"

export type PluginImageType = {
	id: string
	url: string
}

export type PluginType = {
	id: string
	name: string
	description: string
	external_url: string | null
	price: string | null
	tags: TagType[]
	images: PluginImageType[]
}

export type PluginListType = {
	items: PluginType[]
	total: number
	pageSize: number
}
