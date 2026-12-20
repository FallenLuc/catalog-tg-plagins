import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useQuery } from "@tanstack/react-query"
import { getSession } from "../session/session.api"

export function useSessionQuery() {
	return useQuery({
		queryKey: QUERY_KEYS.session.all,
		queryFn: getSession,
		staleTime: Infinity
	})
}
