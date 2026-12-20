import { createReduxStore } from "@store"
import type { MainStateMap } from "@store"
import type { PropsWithChildren } from "react"
import { memo } from "react"
import { Provider } from "react-redux"

type StoreProviderProps = {
	initialState?: MainStateMap
} & PropsWithChildren

export const StoreProvider = memo<StoreProviderProps>(props => {
	const { children, initialState } = props

	const store = createReduxStore(initialState)

	return <Provider store={store}>{children}</Provider>
})
