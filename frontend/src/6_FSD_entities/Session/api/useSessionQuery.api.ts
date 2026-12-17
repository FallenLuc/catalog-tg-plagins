import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useQuery } from "@tanstack/react-query"
import { getSession } from "./session.api"

/**
 * Единственный источник текущей роли для шапки и роутера.
 *
 * Роль — серверное состояние: она живёт в кеше TanStack Query и не
 * дублируется в Redux или localStorage. Меняется только входом/выходом,
 * которые пишут результат в кеш через `setQueryData`, поэтому `staleTime:
 * Infinity` — иначе при каждом монтировании нового потребителя (роутер,
 * шапка, AdminPanel) сессия считалась бы устаревшей и перезапрашивалась.
 */
export function useSessionQuery() {
	return useQuery({
		queryKey: QUERY_KEYS.session.all,
		queryFn: getSession,
		staleTime: Infinity
	})
}
