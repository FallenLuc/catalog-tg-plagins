import { buildSlice } from "@helpers/buildSlice/buildSlice.helper"
import type { PayloadAction } from "@reduxjs/toolkit"
import type { CatalogFilterStateMap } from "../../storeTypes/catalogFilterState.map"

const initialState: CatalogFilterStateMap = {
	search: "",
	tags: [],
	page: 1
}

export const catalogFilterSlice = buildSlice({
	name: "catalogFilter",
	initialState,
	reducers: {
		setSearch(state, action: PayloadAction<string>) {
			state.search = action.payload
			state.page = 1
		},
		setTags(state, action: PayloadAction<string[]>) {
			state.tags = action.payload
			state.page = 1
		},
		setPage(state, action: PayloadAction<number>) {
			state.page = action.payload
		}
	}
})

export const {
	actions: catalogFilterActions,
	reducer: catalogFilterReducer,
	useActions: useCatalogFilterActions
} = catalogFilterSlice
