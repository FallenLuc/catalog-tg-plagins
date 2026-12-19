import { withStore } from "@decorators/testing/Store.decorator"
import { renderHook } from "@testing-library/react"
import type { MainStateMap } from "@store"
import { buildSelector } from "./buildSelector.helper"

const state = (page: number): MainStateMap => ({
	catalogFilter: { search: "", tags: [], page }
})

describe("buildSelector", () => {
	it("возвращает пару [хук, селектор]", () => {
		const [usePage, selector] = buildSelector((s: MainStateMap) => s.catalogFilter.page)

		expect(typeof usePage).toBe("function")
		expect(typeof selector).toBe("function")
	})

	it("хук выбирает значение из стора, а селектор — из состояния", () => {
		const [usePage, selector] = buildSelector((s: MainStateMap) => s.catalogFilter.page)
		const { wrapper } = withStore({ catalogFilter: { search: "", tags: [], page: 7 } })

		const { result } = renderHook(() => usePage(), { wrapper })

		expect(result.current).toBe(7)
		expect(selector(state(7))).toBe(7)
	})

	it("передаёт дополнительные аргументы в селектор", () => {
		const [useField] = buildSelector((s: MainStateMap, field: "search" | "page") =>
			field === "page" ? s.catalogFilter.page : s.catalogFilter.search
		)
		const { wrapper } = withStore({
			catalogFilter: { search: "abc", tags: [], page: 3 }
		})

		const { result } = renderHook(() => useField("search"), { wrapper })

		expect(result.current).toBe("abc")
	})
})
