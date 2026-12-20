import { renderHook } from "@testing-library/react"
import { makeCatalogFilter } from "../../../mocks/catalogFilter.mock"
import { useCatalogFilterUrlSync } from "./useCatalogFilterUrlSync.hook"

const mockNavigate = jest.fn()

jest.mock("react-router-dom", () => ({
	useNavigate: () => mockNavigate
}))

describe("useCatalogFilterUrlSync", () => {
	beforeEach(() => {
		mockNavigate.mockReset()
	})

	it("синхронизирует фильтр в URL с replace", () => {
		const filter = makeCatalogFilter({ search: "abc", tags: ["x", "y"], page: 3 })

		renderHook(() => useCatalogFilterUrlSync(filter))

		expect(mockNavigate).toHaveBeenCalledWith(
			{ search: "q=abc&tags=x%2Cy&page=3" },
			{ replace: true }
		)
	})

	it("повторно вызывает navigate при изменении фильтра", () => {
		const { rerender } = renderHook(({ filter }) => useCatalogFilterUrlSync(filter), {
			initialProps: { filter: makeCatalogFilter({ search: "a" }) }
		})

		expect(mockNavigate).toHaveBeenCalledWith({ search: "q=a" }, { replace: true })

		rerender({ filter: makeCatalogFilter({ search: "b" }) })

		expect(mockNavigate).toHaveBeenCalledWith({ search: "q=b" }, { replace: true })
	})
})
