import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import type { ReactNode } from "react"

/**
 * Декоратор с чистым `QueryClient` для TanStack Query.
 * Возвращает и сам `queryClient`, чтобы в тесте можно было греть/чистить кеш.
 */
export function withQueryClient() {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } }
	})

	const wrapper = ({ children }: { children: ReactNode }) => (
		<QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
	)

	return { queryClient, wrapper }
}
