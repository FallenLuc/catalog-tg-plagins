import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { mapPluginList } from "../model/helpers/mapPlugin.helper"
import { getPlugins, type PluginListQueryType } from "./plugin.api"

export function usePlugins(query: PluginListQueryType = {}) {
	const search = query.search ?? ""
	const tags = query.tags ?? []

	return useQuery({
		queryKey: QUERY_KEYS.plugins.list(search, tags),
		queryFn: () => getPlugins(query),
		select: mapPluginList,
		staleTime: Infinity
	})
}
