import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useQuery } from "@tanstack/react-query"
import { getPluginById } from "../plugin/plugin.api"

/**
 * Один плагин в исходном виде (числовые id, без `select`) для формы
 * редактирования. Использует тот же ключ, что и `usePlugin`, поэтому при
 * открытии формы данные берутся из кеша, если плагин уже был загружен.
 * `staleTime: Infinity` — данные не перезапрашиваются, пока не
 * инвалидированы после сохранения.
 */
export function useAdminPlugin(id: string, enabled: boolean) {
	return useQuery({
		queryKey: QUERY_KEYS.plugins.byId(id),
		queryFn: () => getPluginById(id),
		enabled: enabled && Boolean(id),
		staleTime: Infinity
	})
}
