import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import TagForm from "./TagForm"

describe("TagForm", () => {
	it("показывает ошибку при пустом названии", async () => {
		render(
			<TagForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={jest.fn()}
				onSuccess={jest.fn()}
			/>
		)

		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		expect(await screen.findByText("Введите название тега")).toBeInTheDocument()
	})

	it("отправляет значения с обрезанным названием и вызывает onSuccess", async () => {
		const onSubmit = jest.fn().mockResolvedValue(undefined)
		const onSuccess = jest.fn()

		render(
			<TagForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={onSubmit}
				onSuccess={onSuccess}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Название тега"), {
			target: { value: " Новинки " }
		})
		fireEvent.change(screen.getByPlaceholderText("Необязательно"), { target: { value: "123" } })
		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ text: "Новинки", telegram_channel_id: "123" })
		)
		await waitFor(() => expect(onSuccess).toHaveBeenCalled())
	})

	it("показывает ошибку при некорректном ID канала", async () => {
		render(
			<TagForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={jest.fn()}
				onSuccess={jest.fn()}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Название тега"), {
			target: { value: "Новинки" }
		})
		fireEvent.change(screen.getByPlaceholderText("Необязательно"), { target: { value: "abc" } })
		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		expect(await screen.findByText("ID канала должен быть числом")).toBeInTheDocument()
	})

	it("показывает ошибку сервера при неудаче", async () => {
		const onSubmit = jest.fn().mockRejectedValue(new Error("boom"))

		render(
			<TagForm
				initialValues={null}
				isSubmitting={false}
				submitText="Создать"
				onSubmit={onSubmit}
				onSuccess={jest.fn()}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Название тега"), {
			target: { value: "Новинки" }
		})
		fireEvent.click(screen.getByRole("button", { name: "Создать" }))

		expect(
			await screen.findByText("Не удалось выполнить действие с тегом. Попробуйте ещё раз")
		).toBeInTheDocument()
	})
})
