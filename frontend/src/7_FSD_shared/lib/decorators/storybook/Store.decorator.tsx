import { type DeepPartial } from "@customTypes/global.types"
import { StoreProvider } from "@providers/StoreProvider"
import type { MainStateMap } from "@store/model/storeTypes/mainState.map"
import type { Decorator } from "@storybook/react"

export const StoreDecorator = (initialState: DeepPartial<MainStateMap>): Decorator => {
	return Story => {
		const state: DeepPartial<MainStateMap> = initialState

		return (
			<StoreProvider initialState={state as MainStateMap}>
				<Story />
			</StoreProvider>
		)
	}
}
