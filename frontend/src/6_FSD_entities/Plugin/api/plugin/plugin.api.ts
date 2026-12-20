import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { PluginDtoType, PluginListDtoType, PluginWriteDtoType } from "../../types/plugin.dto"

export type PluginListQueryType = {
	search?: string
	tags?: readonly string[]
	page?: number
}

export function getPlugins(query: PluginListQueryType = {}): Promise<PluginListDtoType> {
	const params: Record<string, string | readonly string[]> = {}

	if (query.search) {
		params.q = query.search
	}

	if (query.tags && query.tags.length > 0) {
		params.tag_ids = query.tags
	}

	if (query.page && query.page > 1) {
		params.page = String(query.page)
	}

	return requestAxios<PluginListDtoType>({
		method: "GET",
		path: REQUEST_PATHS.plugins.list,
		params
	})
}

export function getPluginById(id: string): Promise<PluginDtoType> {
	return requestAxios<PluginDtoType>({
		method: "GET",
		path: REQUEST_PATHS.plugins.byId(id)
	})
}

export function createPlugin(
	body: PluginWriteDtoType,
	files: readonly File[]
): Promise<PluginDtoType> {
	return requestAxios<PluginDtoType>({
		method: "POST",
		bodyType: "multipart",
		path: REQUEST_PATHS.plugins.create,
		body: { payload: body, files }
	})
}

export function updatePlugin(
	id: string,
	body: PluginWriteDtoType,
	files: readonly File[]
): Promise<PluginDtoType> {
	return requestAxios<PluginDtoType>({
		method: "PUT",
		bodyType: "multipart",
		path: REQUEST_PATHS.plugins.byId(id),
		body: { payload: body, files }
	})
}

export function deletePlugin(id: string): Promise<void> {
	return requestAxios<void>({
		method: "DELETE",
		path: REQUEST_PATHS.plugins.byId(id)
	})
}
