import type { PluginDto, PluginImageDto, PluginListDto, PluginTagDto } from "../../types/plugin.dto"
import type { Plugin, PluginImage, PluginTag } from "../../types/plugin"

function mapPluginImage(dto: PluginImageDto): PluginImage {
	return {
		id: String(dto.id),
		url: dto.url
	}
}

function mapPluginTag(dto: PluginTagDto): PluginTag {
	return {
		id: String(dto.id),
		text: dto.text
	}
}

export function mapPlugin(dto: PluginDto): Plugin {
	return {
		id: String(dto.id),
		name: dto.name,
		description: dto.description,
		external_url: dto.external_url,
		price: dto.price,
		tags: dto.tags.map(mapPluginTag),
		images: dto.images.map(mapPluginImage)
	}
}

export function mapPluginList(dto: PluginListDto): Plugin[] {
	return dto.items.map(mapPlugin)
}
