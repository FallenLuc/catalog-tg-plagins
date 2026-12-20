import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fireEvent, fn, within } from "storybook/test"
import { LoginModal } from "./LoginModal"

const meta: Meta<typeof LoginModal> = {
	title: "features/LoginModal",
	component: LoginModal,
	argTypes: {
		open: { table: { disable: true } }
	},
	args: {
		open: true,
		isPending: false,
		onClose: fn(),
		onSubmit: fn()
	}
}

export default meta

type Story = StoryObj<typeof LoginModal>

export const Interactive: Story = {}

export const Submitting: Story = withNoControls({
	args: { isPending: true }
})

export const EmptySubmit: Story = withNoControls({
	play: async () => {
		const body = within(document.body)

		await body.findByPlaceholderText("Логин")
		fireEvent.click(body.getByRole("button", { name: "Войти" }))

		await body.findByText("Введите логин")
	}
})

export const LoginError: Story = withNoControls({
	args: {
		onSubmit: async () => {
			throw new ApiError("Неверный логин или пароль", {
				code: API_ERROR_CODES.invalidCredentials
			})
		}
	},
	play: async () => {
		const body = within(document.body)

		await body.findByPlaceholderText("Логин")
		fireEvent.change(body.getByPlaceholderText("Логин"), { target: { value: "admin" } })
		fireEvent.change(body.getByPlaceholderText("Пароль"), { target: { value: "secret" } })
		fireEvent.click(body.getByRole("button", { name: "Войти" }))

		await body.findByText("Неверный логин или пароль")
	}
})
