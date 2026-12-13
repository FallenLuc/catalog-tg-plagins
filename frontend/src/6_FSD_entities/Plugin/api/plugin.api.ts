import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { PluginDto, PluginListDto } from "../types/plugin.dto"

export function getPlugins(): Promise<PluginListDto> {
	return requestAxios<PluginListDto>({
		method: "GET",
		path: REQUEST_PATHS.plugins.list
	})
}

export function getPluginById(id: string): Promise<PluginDto> {
	return requestAxios<PluginDto>({
		method: "GET",
		path: REQUEST_PATHS.plugins.byId(id)
	})
}
