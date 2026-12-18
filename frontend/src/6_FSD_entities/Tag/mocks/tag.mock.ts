import type { AdminTagDtoType, TagDtoType, TagType, TagWriteDtoType } from "@entities/Tag"

export function makeTagDto(overrides: Partial<TagDtoType> = {}): TagDtoType {
	return { id: 1, text: "Новинки", ...overrides }
}

export function makeTag(overrides: Partial<TagType> = {}): TagType {
	return { id: "1", text: "Новинки", ...overrides }
}

export function makeAdminTagDto(overrides: Partial<AdminTagDtoType> = {}): AdminTagDtoType {
	return { id: 1, text: "Новинки", telegram_channel_id: null, ...overrides }
}

export function makeTagWriteDto(overrides: Partial<TagWriteDtoType> = {}): TagWriteDtoType {
	return { text: "Новинки", telegram_channel_id: null, ...overrides }
}
