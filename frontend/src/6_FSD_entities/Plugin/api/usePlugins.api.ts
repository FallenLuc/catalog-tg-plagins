import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../model/constants/queryKeys.constant"
import { mapPluginList } from "../model/helpers/mapPlugin.helper"
import { getPlugins } from "./plugin.api"

export function usePlugins() {
	return useQuery({
		queryKey: QUERY_KEYS.plugins.all,
		queryFn: getPlugins,
		select: mapPluginList,
		staleTime: Infinity
	})
}
