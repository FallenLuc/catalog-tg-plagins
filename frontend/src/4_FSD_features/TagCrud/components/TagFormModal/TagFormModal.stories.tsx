import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import { makeTagWriteDto } from "@entities/Tag/mocks/tag.mock"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fireEvent, fn, within } from "storybook/test"
import { TagFormModal } from "./TagFormModal"

const meta: Meta<typeof TagFormModal> = {
	title: "features/TagFormModal",
	component: TagFormModal,
	argTypes: {
		open: { table: { disable: true } },
		title: { table: { disable: true } },
		submitText: { table: { disable: true } },
		initialValues: { table: { disable: true } }
	},
	args: {
		open: true,
		title: "Создать тег",
		submitText: "Создать",
		isSubmitting: false,
		loading: false,
		initialValues: null,
		onClose: fn(),
		onSubmit: fn()
	}
}

export default meta

type Story = StoryObj<typeof TagFormModal>

export const Interactive: Story = {}

export const Edit: Story = withNoControls({
	args: {
		title: "Редактировать тег",
		submitText: "Сохранить",
		initialValues: makeTagWriteDto({
			text: "Новинки",
			telegram_channel_id: "-1001234567890"
		})
	}
})

export const Submitting: Story = withNoControls({
	args: { isSubmitting: true }
})

export const Loading: Story = withNoControls({
	args: { loading: true }
})

export const EmptySubmit: Story = withNoControls({
	play: async () => {
		const body = within(document.body)

		await body.findByPlaceholderText("Название тега")
		fireEvent.click(body.getByRole("button", { name: "Создать" }))

		await body.findByText("Введите название тега")
	}
})

export const InvalidChannelId: Story = withNoControls({
	play: async () => {
		const body = within(document.body)

		await body.findByPlaceholderText("Название тега")
		fireEvent.change(body.getByPlaceholderText("Название тега"), {
			target: { value: "Новинки" }
		})
		fireEvent.change(body.getByPlaceholderText("Необязательно"), {
			target: { value: "abc" }
		})
		fireEvent.click(body.getByRole("button", { name: "Создать" }))

		await body.findByText("ID канала должен быть числом")
	}
})

export const SubmitError: Story = withNoControls({
	args: {
		onSubmit: async () => {
			throw new ApiError("Тег с таким названием уже существует", {
				code: API_ERROR_CODES.tagTextConflict
			})
		}
	},
	play: async () => {
		const body = within(document.body)

		await body.findByPlaceholderText("Название тега")
		fireEvent.change(body.getByPlaceholderText("Название тега"), {
			target: { value: "Новинки" }
		})
		fireEvent.click(body.getByRole("button", { name: "Создать" }))

		await body.findByText("Тег с таким названием уже существует")
	}
})
