import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useQuery } from "@tanstack/react-query"
import { getSession } from "./session.api"

/**
 * Единственный источник текущей роли для шапки и роутера.
 *
 * Роль — серверное состояние: она живёт в кеше TanStack Query и не
 * дублируется в Redux или localStorage. Сессия всегда считается актуальной
 * и перепроверяется при возвращении на вкладку, поэтому `staleTime` здесь
 * не копируется из запросов каталога.
 */
export function useSessionQuery() {
	return useQuery({
		queryKey: QUERY_KEYS.session.all,
		queryFn: getSession,
		refetchOnWindowFocus: true
	})
}
