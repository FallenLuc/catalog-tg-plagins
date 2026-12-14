import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { mapTag } from "../model/helpers/mapTag.helper"
import { getTags } from "./tag.api"

export function useTags() {
	return useQuery({
		queryKey: QUERY_KEYS.tags.all,
		queryFn: getTags,
		select: tags => tags.map(mapTag),
		staleTime: Infinity
	})
}
