import { PageDecorator } from "@decorators/storybook/Page.decorator"
import { makePlaceholderImage } from "@helpers/makePlaceholderImage/makePlaceholderImage.helper"
import { makePlugin, makePluginImage } from "@entities/Plugin/mocks/plugin.mock"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { PluginList } from "./PluginList"

const plugins = Array.from({ length: 8 }, (_, index) =>
	makePlugin({
		id: String(index + 1),
		name: `Плагин ${index + 1}`,
		description: "Описание плагина для карточки в каталоге",
		images: [
			makePluginImage({
				id: String(index + 1),
				url: makePlaceholderImage(`Изображение ${index + 1}`)
			})
		]
	})
)

const meta: Meta<typeof PluginList> = {
	title: "entities/PluginList",
	component: PluginList,
	decorators: [PageDecorator],
	argTypes: {
		plugins: { table: { disable: true } },
		renderActions: { table: { disable: true } }
	},
	args: { plugins }
}

export default meta

type Story = StoryObj<typeof PluginList>

export const Default: Story = {}

export const Empty: Story = {
	args: { plugins: [] }
}
