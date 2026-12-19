import type { DeepPartial } from "@customTypes/global.types"
import type { MainStateMap } from "@store"
import { createReduxStore } from "@store"
import type { ReactNode } from "react"
import { Provider } from "react-redux"

/**
 * Декоратор с реальным стором приложения (аналог storybook-декоратора `StoreDecorator`).
 * Возвращает и `store`, чтобы в тесте можно было диспатчить действия.
 */
export function withStore(initialState: DeepPartial<MainStateMap> = {}) {
	const store = createReduxStore(initialState as MainStateMap)

	const wrapper = ({ children }: { children: ReactNode }) => (
		<Provider store={store}>{children}</Provider>
	)

	return { store, wrapper }
}
