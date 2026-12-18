import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { AdminTagDtoType, TagDtoType, TagWriteDtoType } from "../../types/tag.dto"

export function getTags(): Promise<TagDtoType[]> {
	return requestAxios<TagDtoType[]>({
		method: "GET",
		path: REQUEST_PATHS.tags.list
	})
}

export function getAdminTagById(id: string): Promise<AdminTagDtoType> {
	return requestAxios<AdminTagDtoType>({
		method: "GET",
		path: REQUEST_PATHS.adminTags.byId(id)
	})
}

export function createTag(body: TagWriteDtoType): Promise<AdminTagDtoType> {
	return requestAxios<AdminTagDtoType>({
		method: "POST",
		bodyType: "json",
		path: REQUEST_PATHS.adminTags.create,
		body
	})
}

export function updateTag(id: string, body: TagWriteDtoType): Promise<AdminTagDtoType> {
	return requestAxios<AdminTagDtoType>({
		method: "PUT",
		bodyType: "json",
		path: REQUEST_PATHS.adminTags.byId(id),
		body
	})
}

export function deleteTag(id: string): Promise<void> {
	return requestAxios<void>({
		method: "DELETE",
		path: REQUEST_PATHS.adminTags.byId(id)
	})
}
