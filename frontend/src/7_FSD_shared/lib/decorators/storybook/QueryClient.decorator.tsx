import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import type { Decorator } from "@storybook/react"
import type { PropsWithChildren } from "react"
import { useMemo } from "react"

type QueryClientDecoratorProps = PropsWithChildren<{
	seed?: (queryClient: QueryClient) => void
}>

function QueryClientDecoratorProvider({ seed, children }: QueryClientDecoratorProps) {
	const queryClient = useMemo(() => {
		const client = new QueryClient({
			defaultOptions: {
				queries: {
					retry: false,
					refetchOnWindowFocus: false
				}
			}
		})

		seed?.(client)

		return client
	}, [seed])

	return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}

/**
 * Декоратор с чистым QueryClient для сторибука.
 * Через `seed` можно заранее положить данные в кеш (теги, сессию),
 * чтобы компоненты на useQuery рендерились без сетевых запросов.
 */
export const QueryClientDecorator =
	(seed?: (queryClient: QueryClient) => void): Decorator =>
	Story => (
		<QueryClientDecoratorProvider seed={seed}>
			<Story />
		</QueryClientDecoratorProvider>
	)
