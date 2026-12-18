import { makeStoreWrapper } from "@mocks/renderWithStore"
import { renderHook } from "@testing-library/react"
import { makeCatalogFilter } from "../../../mocks/catalogFilter.mock"
import {
	useCatalogFilterSelect,
	useCatalogPluginPageSelect,
	useCatalogPluginSearchSelect,
	useCatalogPluginSelectedTagsSelect
} from "./catalogFilter.selectors"

const filter = makeCatalogFilter({ search: "abc", tags: ["1", "2"], page: 3 })
const { wrapper } = makeStoreWrapper({ catalogFilter: filter })

describe("селекторы catalogFilter", () => {
	it("выбирает search", () => {
		const { result } = renderHook(() => useCatalogPluginSearchSelect(), { wrapper })

		expect(result.current).toBe("abc")
	})

	it("выбирает выбранные теги", () => {
		const { result } = renderHook(() => useCatalogPluginSelectedTagsSelect(), { wrapper })

		expect(result.current).toEqual(["1", "2"])
	})

	it("выбирает page", () => {
		const { result } = renderHook(() => useCatalogPluginPageSelect(), { wrapper })

		expect(result.current).toBe(3)
	})

	it("выбирает весь срез состояния", () => {
		const { result } = renderHook(() => useCatalogFilterSelect(), { wrapper })

		expect(result.current).toEqual(filter)
	})
})
