import { makePlugin } from "@entities/Plugin/mocks/plugin.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen, waitFor } from "@testing-library/react"
import { usePluginCrud } from "../../model/hooks/usePluginCrud/usePluginCrud.hook"
import { DeletePluginButton } from "./DeletePluginButton"

jest.mock("../../model/hooks/usePluginCrud/usePluginCrud.hook", () => ({
	usePluginCrud: jest.fn()
}))

const usePluginCrudMock = jest.mocked(usePluginCrud)

describe("DeletePluginButton", () => {
	beforeEach(() => {
		usePluginCrudMock.mockReset()
	})

	it("открывает подтверждение и удаляет плагин", async () => {
		const deletePlugin = jest.fn().mockResolvedValue(undefined)
		const onDeleted = jest.fn()
		usePluginCrudMock.mockReturnValue({
			createPlugin: jest.fn(),
			isCreatePending: false,
			updatePlugin: jest.fn(),
			isUpdatePending: false,
			deletePlugin,
			isDeletePending: false
		})

		renderWithProviders(
			<DeletePluginButton
				plugin={makePlugin({ id: "1", name: "Тест" })}
				onDeleted={onDeleted}
			/>
		)

		fireEvent.click(screen.getByRole("button"))

		expect(await screen.findByText("Удалить плагин «Тест»?")).toBeInTheDocument()

		fireEvent.click(screen.getByRole("button", { name: "Удалить" }))

		await waitFor(() => expect(deletePlugin).toHaveBeenCalledWith("1"))
		await waitFor(() => expect(onDeleted).toHaveBeenCalled())
	})

	it("не вызывает deletePlugin без подтверждения", () => {
		const deletePlugin = jest.fn().mockResolvedValue(undefined)
		usePluginCrudMock.mockReturnValue({
			createPlugin: jest.fn(),
			isCreatePending: false,
			updatePlugin: jest.fn(),
			isUpdatePending: false,
			deletePlugin,
			isDeletePending: false
		})

		renderWithProviders(<DeletePluginButton plugin={makePlugin({ id: "1", name: "Тест" })} />)

		fireEvent.click(screen.getByRole("button"))

		expect(deletePlugin).not.toHaveBeenCalled()
	})
})
