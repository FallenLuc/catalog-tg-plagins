import { getTags } from "@entities/Tag/api/tag/tag.api"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { fireEvent, screen, waitFor } from "@testing-library/react"
import PluginForm from "./PluginForm"

jest.mock("@entities/Tag/api/tag/tag.api", () => ({
	getTags: jest.fn()
}))

const getTagsMock = jest.mocked(getTags)

describe("PluginForm", () => {
	beforeEach(() => {
		getTagsMock.mockReset()
		getTagsMock.mockResolvedValue([makeTagDto()])
	})

	it("показывает ошибки валидации для обязательных полей", async () => {
		renderWithProviders(
			<PluginForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={jest.fn()}
				onSuccess={jest.fn()}
			/>
		)

		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		expect(await screen.findByText("Введите название плагина")).toBeInTheDocument()
		expect(screen.getByText("Введите цену")).toBeInTheDocument()
	})

	it("отправляет payload и вызывает onSuccess", async () => {
		const onSubmit = jest.fn().mockResolvedValue(undefined)
		const onSuccess = jest.fn()

		renderWithProviders(
			<PluginForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={onSubmit}
				onSuccess={onSuccess}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Название плагина"), {
			target: { value: "Плагин" }
		})
		fireEvent.change(screen.getByPlaceholderText("Например: 1 490 ₽"), {
			target: { value: "100 ₽" }
		})
		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		await waitFor(() => expect(onSuccess).toHaveBeenCalled())

		const [payload, files] = onSubmit.mock.calls[0]
		expect(payload).toMatchObject({ name: "Плагин", price: "100 ₽" })
		expect(files).toEqual([])
	})
})
