import type { CatalogFilterStateMap } from "../../storeTypes/catalogFilterState.map"
import { catalogFilterActions, catalogFilterReducer } from "./catalogFilter.slice"

describe("catalogFilterReducer", () => {
	it("устанавливает search и сбрасывает страницу", () => {
		const state = catalogFilterReducer(
			{ search: "", tags: ["a"], page: 5 },
			catalogFilterActions.setSearch("abc")
		)

		expect(state).toEqual({ search: "abc", tags: ["a"], page: 1 })
	})

	it("устанавливает tags и сбрасывает страницу", () => {
		const state = catalogFilterReducer(
			{ search: "x", tags: [], page: 5 },
			catalogFilterActions.setTags(["a", "b"])
		)

		expect(state).toEqual({ search: "x", tags: ["a", "b"], page: 1 })
	})

	it("устанавливает page", () => {
		const initialState: CatalogFilterStateMap = { search: "", tags: [], page: 1 }

		expect(catalogFilterReducer(initialState, catalogFilterActions.setPage(3)).page).toBe(3)
	})
})
