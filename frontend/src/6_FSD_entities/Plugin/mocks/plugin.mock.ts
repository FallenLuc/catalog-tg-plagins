import type { PluginImageType, PluginListType, PluginType } from "@entities/Plugin"
import type {
	PluginDtoType,
	PluginImageDtoType,
	PluginListDtoType,
	PluginWriteDtoType
} from "../types/plugin.dto"
import { makeTag, makeTagDto } from "../../Tag/mocks/tag.mock"

export function makePluginImageDto(
	overrides: Partial<PluginImageDtoType> = {}
): PluginImageDtoType {
	return { id: 1, url: "/media/1.png", ...overrides }
}

export function makePluginImage(overrides: Partial<PluginImageType> = {}): PluginImageType {
	return { id: "1", url: "/media/1.png", ...overrides }
}

export function makePluginDto(overrides: Partial<PluginDtoType> = {}): PluginDtoType {
	return {
		id: 1,
		name: "Плагин",
		description: "Описание",
		external_url: null,
		price: "990 ₽",
		tags: [makeTagDto()],
		images: [makePluginImageDto()],
		...overrides
	}
}

export function makePlugin(overrides: Partial<PluginType> = {}): PluginType {
	return {
		id: "1",
		name: "Плагин",
		description: "Описание",
		external_url: null,
		price: "990 ₽",
		tags: [makeTag()],
		images: [makePluginImage()],
		...overrides
	}
}

export function makePluginListDto(overrides: Partial<PluginListDtoType> = {}): PluginListDtoType {
	return { items: [makePluginDto()], page: 1, page_size: 20, total: 1, ...overrides }
}

export function makePluginList(overrides: Partial<PluginListType> = {}): PluginListType {
	return { items: [makePlugin()], total: 1, pageSize: 20, ...overrides }
}

export function makePluginWriteDto(
	overrides: Partial<PluginWriteDtoType> = {}
): PluginWriteDtoType {
	return {
		name: "Плагин",
		description: "Описание",
		external_url: null,
		price: "990 ₽",
		tag_ids: [1],
		images: [{ file_index: 0 }],
		...overrides
	}
}
