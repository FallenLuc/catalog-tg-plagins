import type { TagDtoType } from "../../../types/tag.dto"
import type { TagType } from "../../../types/tag"

export function mapTag(dto: TagDtoType): TagType {
	return {
		id: String(dto.id),
		text: dto.text
	}
}
