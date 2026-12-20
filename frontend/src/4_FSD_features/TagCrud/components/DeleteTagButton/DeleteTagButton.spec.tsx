import { makeTag } from "@entities/Tag/mocks/tag.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen, waitFor } from "@testing-library/react"
import { useTagCrud } from "../../model/hooks/useTagCrud/useTagCrud.hook"
import { DeleteTagButton } from "./DeleteTagButton"

jest.mock("../../model/hooks/useTagCrud/useTagCrud.hook", () => ({
	useTagCrud: jest.fn()
}))

const useTagCrudMock = jest.mocked(useTagCrud)

describe("DeleteTagButton", () => {
	beforeEach(() => {
		useTagCrudMock.mockReset()
	})

	it("удаляет тег после подтверждения", async () => {
		const deleteTag = jest.fn().mockResolvedValue(undefined)
		useTagCrudMock.mockReturnValue({
			createTag: jest.fn(),
			isCreatePending: false,
			updateTag: jest.fn(),
			isUpdatePending: false,
			deleteTag,
			isDeletePending: false
		})

		renderWithProviders(<DeleteTagButton tag={makeTag({ id: "1", text: "Новинки" })} />)

		fireEvent.click(screen.getByRole("button"))

		expect(await screen.findByText("Удалить тег «Новинки»?")).toBeInTheDocument()

		fireEvent.click(screen.getByRole("button", { name: "Удалить" }))

		await waitFor(() => expect(deleteTag).toHaveBeenCalledWith("1"))
	})
})
