import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { mapPlugin } from "../../model/helpers/mapPlugin/mapPlugin.helper"
import { getPluginById } from "../plugin/plugin.api"

export function usePlugin(id: string) {
	return useQuery({
		queryKey: QUERY_KEYS.plugins.byId(id),
		queryFn: () => getPluginById(id),
		select: mapPlugin,
		enabled: Boolean(id)
	})
}
