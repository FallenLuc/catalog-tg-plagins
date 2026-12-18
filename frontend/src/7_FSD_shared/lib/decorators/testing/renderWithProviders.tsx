import type { DeepPartial } from "@customTypes/global.types"
import { render, type RenderResult } from "@testing-library/react"
import type { MainStateMap } from "@store/model/storeTypes/mainState.map"
import type { ReactElement, ReactNode } from "react"
import { withQueryClient } from "./QueryClient.decorator"
import { withRouter } from "./Router.decorator"
import { withStore } from "./Store.decorator"

type RenderWithProvidersOptions = {
	initialState?: DeepPartial<MainStateMap>
	route?: string
}

/**
 * Рендер компонента внутри всех провайдеров приложения (Store + Query + Router),
 * собранных из декораторов этого же модуля.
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
