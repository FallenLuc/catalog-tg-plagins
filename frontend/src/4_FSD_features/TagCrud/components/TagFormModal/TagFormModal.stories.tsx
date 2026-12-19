import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import { makeTagWriteDto } from "@entities/Tag/mocks/tag.mock"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fn } from "storybook/test"
import { TagFormModal } from "./TagFormModal"

const meta: Meta<typeof TagFormModal> = {
	title: "features/TagFormModal",
	component: TagFormModal,
	argTypes: {
		// Модалка всегда открыта в стори; заголовок, текст кнопки и стартовые
		// значения фиксируются конкретной историей, а не контролами.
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
