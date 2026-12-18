import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"

/**
 * Обёртка для `renderHook` (и RTL) с чистым `QueryClient`.
 * Возвращает и сам `queryClient`, чтобы в тестах можно было проверить кеш
 * (getQueryData / invalidate / setQueryData) после работы хука.
 */
export function makeQueryClientWrapper() {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } }
	})

	const wrapper = ({ children }: { children: ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	)

	return { queryClient, wrapper }
}
