import { makeStoreWrapper } from "@mocks/renderWithStore"
import { act, renderHook } from "@testing-library/react"
import { makeCatalogFilter } from "../../../mocks/catalogFilter.mock"
import { catalogFilterActions } from "../../slice/catalogFilterSlice/catalogFilter.slice"
import { useDebouncedCatalogFilter } from "./useDebouncedCatalogFilter.hook"

describe("useDebouncedCatalogFilter", () => {
	beforeEach(() => {
		jest.useFakeTimers()
	})

	afterEach(() => {
		jest.useRealTimers()
	})

	it("возвращает фильтр и обновляет его после задержки", () => {
		const { store, wrapper } = makeStoreWrapper({
			catalogFilter: makeCatalogFilter({ search: "a", tags: [], page: 1 })
		})

		const { result } = renderHook(() => useDebouncedCatalogFilter(), { wrapper })

		expect(result.current.search).toBe("a")

		act(() => {
			store.dispatch(catalogFilterActions.setSearch("ab"))
		})

		expect(result.current.search).toBe("a")

		act(() => {
			jest.advanceTimersByTime(400)
		})

		expect(result.current.search).toBe("ab")
	})

	it("учитывает переданную задержку", () => {
		const { store, wrapper } = makeStoreWrapper({
			catalogFilter: makeCatalogFilter({ search: "a", tags: [], page: 1 })
		})

		const { result } = renderHook(() => useDebouncedCatalogFilter(1000), { wrapper })

		act(() => {
			store.dispatch(catalogFilterActions.setSearch("ab"))
		})

		act(() => {
			jest.advanceTimersByTime(500)
		})

		expect(result.current.search).toBe("a")

		act(() => {
			jest.advanceTimersByTime(500)
		})

		expect(result.current.search).toBe("ab")
	})
})
