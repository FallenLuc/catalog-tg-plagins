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
	price: string
	tags: TagDtoType[]
	images: PluginImageDtoType[]
}

export type PluginListDtoType = {
	items: PluginDtoType[]
	page: number
	page_size: number
	total: number
}

export type PluginImageWriteDtoType = { id: number } | { file_index: number }

export type PluginWriteDtoType = {
	name: string
	description: string
	external_url: string | null
	price: string
	tag_ids: number[]
	images: PluginImageWriteDtoType[]
}
