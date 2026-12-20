import { buildCatalogFilterSearch, parseCatalogFilterFromSearch } from "./catalogFilterUrl.helper"

describe("parseCatalogFilterFromSearch", () => {
	it("разбирает все параметры", () => {
		expect(parseCatalogFilterFromSearch("?q=abc&tags=x,y&page=3")).toEqual({
			search: "abc",
			tags: ["x", "y"],
			page: 3
		})
	})

	it("возвращает значения по умолчанию для пустой строки", () => {
		expect(parseCatalogFilterFromSearch("")).toEqual({ search: "", tags: [], page: 1 })
	})

	it("игнорирует пустые элементы в списке тегов", () => {
		expect(parseCatalogFilterFromSearch("?tags=,x,,y,")).toEqual({
			search: "",
			tags: ["x", "y"],
			page: 1
		})
	})

	it("заменяет невалидную страницу на fallback", () => {
		expect(parseCatalogFilterFromSearch("?page=abc").page).toBe(1)
		expect(parseCatalogFilterFromSearch("?page=0").page).toBe(1)
		expect(parseCatalogFilterFromSearch("?page=-1").page).toBe(1)
	})
})

describe("buildCatalogFilterSearch", () => {
	it("возвращает пустую строку для фильтра по умолчанию", () => {
		expect(buildCatalogFilterSearch({ search: "", tags: [], page: 1 })).toBe("")
	})

	it("обратимо сериализует заданные поля", () => {
		const filter = { search: "abc", tags: ["x", "y"], page: 3 }

		expect(parseCatalogFilterFromSearch(`?${buildCatalogFilterSearch(filter)}`)).toEqual(filter)
	})

	it("не пишет page, когда он равен 1", () => {
		const query = buildCatalogFilterSearch({ search: "abc", tags: ["x"], page: 1 })

		expect(query).toBe("q=abc&tags=x")
	})
})
