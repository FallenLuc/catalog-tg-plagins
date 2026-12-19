import { makeCatalogFilter } from "@features/CatalogFilter/mocks/catalogFilter.mock"
import { getTags } from "@entities/Tag/api/tag/tag.api"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen, waitFor } from "@testing-library/react"
import { CatalogFilter } from "./CatalogFilter"

jest.mock("@entities/Tag/api/tag/tag.api", () => ({
	getTags: jest.fn()
}))

const getTagsMock = jest.mocked(getTags)

describe("CatalogFilter", () => {
	beforeEach(() => {
		getTagsMock.mockReset()
	})

	it("обновляет поиск в сторе и сбрасывает страницу", () => {
		getTagsMock.mockResolvedValue([])
		const { store } = renderWithProviders(<CatalogFilter />, {
			initialState: { catalogFilter: makeCatalogFilter({ search: "", page: 3 }) }
		})

		fireEvent.change(screen.getByPlaceholderText("Поиск плагинов"), {
			target: { value: "abc" }
		})

		expect(store.getState().catalogFilter.search).toBe("abc")
		expect(store.getState().catalogFilter.page).toBe(1)
	})

	it("запрашивает теги для фильтра", async () => {
		getTagsMock.mockResolvedValue([makeTagDto()])
		renderWithProviders(<CatalogFilter />)

		await waitFor(() => expect(getTagsMock).toHaveBeenCalled())
		expect(screen.getByText("Фильтр по тегам")).toBeInTheDocument()
	})
})
