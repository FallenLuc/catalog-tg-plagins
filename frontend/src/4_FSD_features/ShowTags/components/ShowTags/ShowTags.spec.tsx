import { getTags } from "@entities/Tag/api/tag/tag.api"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen } from "@testing-library/react"
import { ShowTags } from "./ShowTags"

jest.mock("@entities/Tag/api/tag/tag.api", () => ({
	getTags: jest.fn()
}))

const getTagsMock = jest.mocked(getTags)

describe("ShowTags", () => {
	beforeEach(() => {
		getTagsMock.mockReset()
	})

	it("открывает модалку со списком тегов по клику", async () => {
		getTagsMock.mockResolvedValue([makeTagDto({ id: 1, text: "Новинки" })])

		renderWithProviders(
			<ShowTags
				createButton={<button type="button">Создать тег</button>}
				renderItemActions={() => []}
			/>
		)

		fireEvent.click(screen.getByRole("button", { name: "Показать теги" }))

		expect(await screen.findByText("Новинки")).toBeInTheDocument()
	})
})
