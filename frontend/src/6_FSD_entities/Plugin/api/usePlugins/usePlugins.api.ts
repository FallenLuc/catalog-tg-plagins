import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { mapPluginList } from "../../model/helpers/mapPlugin/mapPlugin.helper"
import { getPlugins, type PluginListQueryType } from "../plugin/plugin.api"

export function usePlugins(query: PluginListQueryType = {}) {
	const search = query.search ?? ""
	const tags = query.tags ?? []
	const page = query.page ?? 1

	return useQuery({
		queryKey: QUERY_KEYS.plugins.list(search, tags, page),
		queryFn: () => getPlugins(query),
		select: mapPluginList,
		staleTime: Infinity
	})
}
