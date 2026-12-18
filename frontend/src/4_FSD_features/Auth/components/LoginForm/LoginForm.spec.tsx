import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import LoginForm from "./LoginForm"

describe("LoginForm", () => {
	it("показывает ошибки валидации при пустых полях", async () => {
		render(
			<LoginForm
				isPending={false}
				onClose={jest.fn()}
				onSubmit={jest.fn()}
			/>
		)

		fireEvent.click(screen.getByRole("button", { name: "Войти" }))

		expect(await screen.findByText("Введите логин")).toBeInTheDocument()
		expect(screen.getByText("Введите пароль")).toBeInTheDocument()
	})

	it("отправляет значения с обрезанным логином и закрывает форму", async () => {
		const onSubmit = jest.fn().mockResolvedValue(undefined)
		const onClose = jest.fn()

		render(
			<LoginForm
				isPending={false}
				onClose={onClose}
				onSubmit={onSubmit}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Логин"), { target: { value: " admin " } })
		fireEvent.change(screen.getByPlaceholderText("Пароль"), { target: { value: "secret" } })
		fireEvent.click(screen.getByRole("button", { name: "Войти" }))

		await waitFor(() =>
			expect(onSubmit).toHaveBeenCalledWith({ username: "admin", password: "secret" })
		)
		await waitFor(() => expect(onClose).toHaveBeenCalled())
	})

	it("показывает сообщение об ошибке сервера", async () => {
		const onSubmit = jest.fn().mockRejectedValue(new Error("boom"))

		render(
			<LoginForm
				isPending={false}
				onClose={jest.fn()}
				onSubmit={onSubmit}
			/>
		)

		fireEvent.change(screen.getByPlaceholderText("Логин"), { target: { value: "admin" } })
		fireEvent.change(screen.getByPlaceholderText("Пароль"), { target: { value: "secret" } })
		fireEvent.click(screen.getByRole("button", { name: "Войти" }))

		expect(await screen.findByText("Не удалось войти. Попробуйте ещё раз")).toBeInTheDocument()
	})
})
