import { parseCatalogFilterFromSearch } from "@features/CatalogFilter/model/helpers/catalogFilterUrl/catalogFilterUrl.helper"
import { catalogFilterReducer } from "@features/CatalogFilter/model/slice/catalogFilterSlice/catalogFilter.slice"
import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { type MainStateMap } from "./model/storeTypes/mainState.map"

export function createReduxStore(initialState?: MainStateMap) {
	const rootReducer = combineReducers({
		catalogFilter: catalogFilterReducer
	})

	const initialFilter =
		initialState?.catalogFilter ?? parseCatalogFilterFromSearch(window.location.search)

	return configureStore({
		reducer: rootReducer,
		devTools: __IS_DEV__,
		preloadedState: {
			...initialState,
			catalogFilter: initialFilter
		},
		middleware: getDefaultMiddleware => getDefaultMiddleware({}).concat()
	})
}
