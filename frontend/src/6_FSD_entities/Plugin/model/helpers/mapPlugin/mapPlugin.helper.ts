import { mapTag } from "@entities/Tag"
import type {
	PluginDtoType,
	PluginImageDtoType,
	PluginListDtoType
} from "../../../types/plugin.dto"
import type { PluginImageType, PluginListType, PluginType } from "../../../types/plugin"

function mapPluginImage(dto: PluginImageDtoType): PluginImageType {
	return {
		id: String(dto.id),
		url: dto.url
	}
}

export function mapPlugin(dto: PluginDtoType): PluginType {
	return {
		id: String(dto.id),
		name: dto.name,
		description: dto.description,
		external_url: dto.external_url,
		price: dto.price,
		tags: dto.tags.map(mapTag),
		images: dto.images.map(mapPluginImage)
	}
}

export function mapPluginList(dto: PluginListDtoType): PluginListType {
	return {
		items: dto.items.map(mapPlugin),
		total: dto.total,
		pageSize: dto.page_size
	}
}
