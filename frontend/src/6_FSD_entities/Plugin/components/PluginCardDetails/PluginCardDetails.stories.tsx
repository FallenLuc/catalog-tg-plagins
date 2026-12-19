import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { RestrictionDecorator } from "@decorators/storybook/Restriction.decorator"
import { makePlugin, makePluginImage } from "@entities/Plugin/mocks/plugin.mock"
import { makePlaceholderImage } from "@helpers/makePlaceholderImage/makePlaceholderImage.helper"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { PluginCardDetails } from "./PluginCardDetails"

type PluginCardDetailsArgs = {
	name: string
	description: string
	price: string
	externalUrl: string
	imageCount: number
}

const meta: Meta<PluginCardDetailsArgs> = {
	title: "entities/PluginCardDetails",
	render: args => (
		<PluginCardDetails
			plugin={makePlugin({
				name: args.name,
				description: args.description,
				price: args.price,
				external_url: args.externalUrl || null,
				images: Array.from({ length: args.imageCount }, (_, index) =>
					makePluginImage({
						id: String(index + 1),
						url: makePlaceholderImage(`Изображение ${index + 1}`)
					})
				)
			})}
		/>
	),
	decorators: [CenterDecorator, RestrictionDecorator("large")],
	argTypes: {
		price: { description: "Пустая строка скрывает цену" },
		externalUrl: {
			description: "Пустая строка скрывает ссылку «Сайт плагина»"
		},
		imageCount: { control: { type: "range", min: 0, max: 5, step: 1 } }
	},
	args: {
		name: "Плагин",
		description:
			"Подробное описание плагина: возможности, сценарии использования и преимущества.",
		price: "1 490 ₽",
		externalUrl: "https://example.org",
		imageCount: 3
	}
}

export default meta

type Story = StoryObj<PluginCardDetailsArgs>

export const Interactive: Story = {}

export const WithoutPrice: Story = withNoControls({
	args: { price: "" }
})

export const WithoutExternalLink: Story = withNoControls({
	args: { externalUrl: "" }
})

export const NoImages: Story = withNoControls({
	args: { imageCount: 0 }
})
