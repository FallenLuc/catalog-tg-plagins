import type { TagDtoType } from "@entities/Tag"

export type PluginImageDtoType = {
	id: number
	url: string
}

export type PluginDtoType = {
	id: number
	name: string
	description: string
	external_url: string | null
	price: string | null
	tags: TagDtoType[]
	images: PluginImageDtoType[]
}

export type PluginListDtoType = {
	items: PluginDtoType[]
	page: number
	page_size: number
	total: number
}
