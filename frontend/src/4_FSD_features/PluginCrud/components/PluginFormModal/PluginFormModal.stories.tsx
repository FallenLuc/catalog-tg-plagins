import { mockTags } from "@_storybook/mocks/handlers"
import { makePluginDto, makePluginImageDto } from "@entities/Plugin/mocks/plugin.mock"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { makePlaceholderImage } from "@helpers/makePlaceholderImage/makePlaceholderImage.helper"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fn } from "storybook/test"
import { PluginFormModal } from "./PluginFormModal"

const TAGS = [
	makeTagDto({ id: 1, text: "Новинки" }),
	makeTagDto({ id: 2, text: "Скидки" }),
	makeTagDto({ id: 3, text: "Популярное" })
]

const meta: Meta<typeof PluginFormModal> = {
	title: "features/PluginFormModal",
	component: PluginFormModal,
	parameters: { msw: { handlers: [mockTags(TAGS)] } },
	argTypes: {
		open: { table: { disable: true } },
		title: { table: { disable: true } },
		submitText: { table: { disable: true } },
		initialValues: { table: { disable: true } }
	},
	args: {
		open: true,
		title: "Создать плагин",
		submitText: "Создать",
		isSubmitting: false,
		loading: false,
		initialValues: null,
		onClose: fn(),
		onSubmit: fn()
	}
}

export default meta

type Story = StoryObj<typeof PluginFormModal>

export const Interactive: Story = {}

export const Edit: Story = withNoControls({
	args: {
		title: "Редактировать плагин",
		submitText: "Сохранить",
		initialValues: makePluginDto({
			id: 1,
			name: "Плагин",
			description: "Описание плагина",
			price: "990 ₽",
			tags: [makeTagDto({ id: 1, text: "Новинки" })],
			images: [makePluginImageDto({ id: 1, url: makePlaceholderImage("Изображение") })]
		})
	}
})

export const Submitting: Story = withNoControls({
	args: { isSubmitting: true }
})

export const Loading: Story = withNoControls({
	args: { loading: true }
})
