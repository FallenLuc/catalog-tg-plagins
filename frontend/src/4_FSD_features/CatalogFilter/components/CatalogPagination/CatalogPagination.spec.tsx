import { makeCatalogFilter } from "@features/CatalogFilter/mocks/catalogFilter.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen } from "@testing-library/react"
import { CatalogPagination } from "./CatalogPagination"

describe("CatalogPagination", () => {
	it("показывает текущую страницу из стора", () => {
		renderWithProviders(
			<CatalogPagination
				total={100}
				pageSize={20}
			/>,
			{
				initialState: { catalogFilter: makeCatalogFilter({ page: 3 }) }
			}
		)

		expect(screen.getByRole("button", { name: "Page 3" })).toHaveAttribute(
			"aria-current",
			"page"
		)
	})

	it("диспатчит setPage при выборе страницы", () => {
		const { store } = renderWithProviders(
			<CatalogPagination
				total={100}
				pageSize={20}
			/>,
			{
				initialState: { catalogFilter: makeCatalogFilter({ page: 1 }) }
			}
		)

		fireEvent.click(screen.getByRole("button", { name: "Page 4" }))

		expect(store.getState().catalogFilter.page).toBe(4)
	})
})
