import type { DeepPartial } from "@customTypes/global.types"
import type { MainStateMap } from "@store/model/storeTypes/mainState.map"
import { createReduxStore } from "@store/store"
import type { ReactNode } from "react"
import { Provider } from "react-redux"

/**
 * Обёртка для `renderHook` (и RTL) с реальным стором приложения.
 * Возвращает и `store`, чтобы в тестах можно было диспатчить действия,
 * и `wrapper` для передачи в `renderHook`/`render`.
 * `initialState` — частичное состояние; `catalogFilter` при необходимости
 * задаётся целиком через `makeCatalogFilter`, иначе берётся из URL.
 */
export function makeStoreWrapper(initialState: DeepPartial<MainStateMap> = {}) {
	const store = createReduxStore(initialState as MainStateMap)

	const wrapper = ({ children }: { children: ReactNode }) => (
		<Provider store={store}>{children}</Provider>
	)

	return { store, wrapper }
}
