import { withStore } from "@decorators/testing/Store.decorator"
import { renderHook } from "@testing-library/react"
import type { CatalogFilterStateMap } from "@features/CatalogFilter"
import type { MainStateMap } from "@store"
import { buildCreateSelector } from "./buildCreateSelector.helper"

const selectFilter = (s: MainStateMap): CatalogFilterStateMap => s.catalogFilter

describe("buildCreateSelector", () => {
	it("возвращает пару [хук, фабрика мемоизированного селектора]", () => {
		const [usePage, generalSelector] = buildCreateSelector(
			[selectFilter],
			filter => filter.page
		)

		expect(typeof usePage).toBe("function")
		expect(typeof generalSelector).toBe("function")
	})

	it("мемоизирует результат: при неизменном состоянии функция не вызывается повторно", () => {
		const compute = jest.fn((filter: CatalogFilterStateMap) => filter.page * 2)
		const [, generalSelector] = buildCreateSelector([selectFilter], compute)

		const select = generalSelector()
		const state = { catalogFilter: { search: "", tags: [], page: 2 } }

		expect(select(state)).toBe(4)
		expect(select(state)).toBe(4)

		expect(compute).toHaveBeenCalledTimes(1)
	})

	it("пересчитывает результат при изменении состояния", () => {
		const compute = jest.fn((filter: CatalogFilterStateMap) => filter.page * 2)
		const [, generalSelector] = buildCreateSelector([selectFilter], compute)

		const select = generalSelector()

		expect(select({ catalogFilter: { search: "", tags: [], page: 2 } })).toBe(4)
		expect(select({ catalogFilter: { search: "", tags: [], page: 3 } })).toBe(6)

		expect(compute).toHaveBeenCalledTimes(2)
	})

	it("хук выбирает мемоизированное значение из стора", () => {
		const [usePage] = buildCreateSelector([selectFilter], filter => filter.page)
		const { wrapper } = withStore({ catalogFilter: { search: "", tags: [], page: 9 } })

		const { result } = renderHook(() => usePage(), { wrapper })

		expect(result.current).toBe(9)
	})

	it("поддерживает дополнительные аргументы", () => {
		const [useField] = buildCreateSelector(
			[selectFilter],
			(filter, field: "search" | "page") => (field === "page" ? filter.page : filter.search)
		)
		const { wrapper } = withStore({
			catalogFilter: { search: "abc", tags: [], page: 3 }
		})

		const { result } = renderHook(() => useField("search"), { wrapper })

		expect(result.current).toBe("abc")
	})
})
