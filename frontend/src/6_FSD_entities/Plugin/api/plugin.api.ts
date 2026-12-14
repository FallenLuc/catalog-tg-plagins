import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { PluginDtoType, PluginListDtoType } from "../types/plugin.dto"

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
