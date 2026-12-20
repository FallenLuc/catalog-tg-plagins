import type { MainStateMap } from "@store"
import { render, type RenderResult } from "@testing-library/react"
import type { ReactElement, ReactNode } from "react"
import type { DeepPartial } from "react-hook-form"
import { withQueryClient } from "@decorators/testing/QueryClient.decorator"
import { withRouter } from "@decorators/testing/Router.decorator"
import { withStore } from "@decorators/testing/Store.decorator"

type RenderWithProvidersOptions = {
	initialState?: DeepPartial<MainStateMap>
	route?: string
}

/**
 * Рендер компонента внутри всех провайдеров приложения (Store + Query + Router),
 * собранных из декораторов `@decorators/testing`.
 * Возвращает и `store`, и `queryClient`, чтобы в тесте можно было диспатчить
 * действия и проверять/греть кеш запросов.
 */
export function renderWithProviders(
	ui: ReactElement,
	{ initialState = {}, route = "/" }: RenderWithProvidersOptions = {}
) {
	const { store, wrapper: storeWrapper } = withStore(initialState)
	const { queryClient, wrapper: queryWrapper } = withQueryClient()
	const { wrapper: routerWrapper } = withRouter([route])

	const wrapper = ({ children }: { children: ReactNode }) =>
		storeWrapper({ children: queryWrapper({ children: routerWrapper({ children }) }) })

	const result = render(ui, { wrapper })

	return { ...result, store, queryClient }
}

export type { RenderResult }
