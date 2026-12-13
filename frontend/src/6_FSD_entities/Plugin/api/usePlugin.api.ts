import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../model/constants/queryKeys.constant"
import { mapPlugin } from "../model/helpers/mapPlugin.helper"
import { getPluginById } from "./plugin.api"

export function usePlugin(id: string) {
	return useQuery({
		queryKey: QUERY_KEYS.plugins.byId(id),
		queryFn: () => getPluginById(id),
		select: mapPlugin,
		enabled: Boolean(id)
	})
}
