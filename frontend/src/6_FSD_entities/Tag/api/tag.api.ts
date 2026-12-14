import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { TagDtoType } from "../types/tag.dto"

export function getTags(): Promise<TagDtoType[]> {
	return requestAxios<TagDtoType[]>({
		method: "GET",
		path: REQUEST_PATHS.tags.list
	})
}
