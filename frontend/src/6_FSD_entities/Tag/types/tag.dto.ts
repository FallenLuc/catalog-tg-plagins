export type TagDtoType = {
	id: number
	text: string
}

export type AdminTagDtoType = {
	id: number
	text: string
	telegram_channel_id: string | null
}

export type TagWriteDtoType = {
	text: string
	telegram_channel_id: string | null
}
