import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useQuery } from "@tanstack/react-query"
import { getAdminTagById } from "../tag/tag.api"

/**
 * Один тег со всеми полями (включая `telegram_channel_id`) для формы
 * редактирования. Запрашивается отдельно при открытии модалки (`enabled`).
 * Без `staleTime`, поэтому каждый раз при открытии данные запрашиваются заново.
 */
export function useAdminTag(id: string, enabled: boolean) {
	return useQuery({
		queryKey: QUERY_KEYS.adminTags.byId(id),
		queryFn: () => getAdminTagById(id),
		enabled
	})
}
