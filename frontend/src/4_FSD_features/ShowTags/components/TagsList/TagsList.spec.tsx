import { getTags } from "@entities/Tag/api/tag/tag.api"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { withQueryClient } from "@decorators/testing/QueryClient.decorator"
import { render, screen } from "@testing-library/react"
import TagsList from "./TagsList"

jest.mock("@entities/Tag/api/tag/tag.api", () => ({
	getTags: jest.fn()
}))

const getTagsMock = jest.mocked(getTags)

const renderTagsList = () => {
	const { wrapper } = withQueryClient()

	return render(
		<TagsList
			createButton={<button type="button">Создать тег</button>}
			renderItemActions={tag => [
				<button
					key={tag.id}
					type="button"
				>
					Удалить {tag.text}
				</button>
			]}
		/>,
		{ wrapper }
	)
}

describe("TagsList", () => {
	beforeEach(() => {
		getTagsMock.mockReset()
	})

	it("рендерит теги и действия над ними", async () => {
		getTagsMock.mockResolvedValue([makeTagDto({ id: 1, text: "Новинки" })])

		renderTagsList()

		expect(await screen.findByText("Новинки")).toBeInTheDocument()
		expect(screen.getByRole("button", { name: "Удалить Новинки" })).toBeInTheDocument()
	})

	it("показывает пустое состояние", async () => {
		getTagsMock.mockResolvedValue([])

		renderTagsList()

		expect(await screen.findByText("Тегов пока нет")).toBeInTheDocument()
	})

	it("показывает ошибку загрузки", async () => {
		getTagsMock.mockRejectedValue(new Error("boom"))

		renderTagsList()

		expect(await screen.findByText("Не удалось загрузить теги")).toBeInTheDocument()
	})
})
