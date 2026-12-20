import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { RestrictionDecorator } from "@decorators/storybook/Restriction.decorator"
import { SessionRoleDecorator } from "@decorators/storybook/SessionRole.decorator"
import { makePlugin, makePluginImage } from "@entities/Plugin/mocks/plugin.mock"
import { PluginCardActions } from "@features/PluginCrud"
import { makePlaceholderImage } from "@helpers/makePlaceholderImage/makePlaceholderImage.helper"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { PluginCard } from "./PluginCard"

type PluginCardArgs = {
	name: string
	description: string
	price: string
	externalUrl: string
	imageCount: number
	admin: boolean
	plugin?: never
	actions?: never
}

function PluginCardDemo({
	name,
	description,
	price,
	externalUrl,
	imageCount,
	admin
}: PluginCardArgs) {
	const plugin = makePlugin({
		name,
		description,
		price,
		external_url: externalUrl || null,
		images: Array.from({ length: imageCount }, (_, index) =>
			makePluginImage({
				id: String(index + 1),
				url: makePlaceholderImage(`Изображение ${index + 1}`)
			})
		)
	})

	return (
		<PluginCard
			plugin={plugin}
			actions={admin ? <PluginCardActions plugin={plugin} /> : undefined}
		/>
	)
}

const meta: Meta<typeof PluginCardDemo> = {
	title: "entities/PluginCard",
	component: PluginCardDemo,
	decorators: [CenterDecorator, RestrictionDecorator("narrow"), SessionRoleDecorator],
	argTypes: {
		plugin: { control: { disable: true }, table: { disable: true } },
		actions: { control: { disable: true }, table: { disable: true } },
		admin: { control: "boolean" },
		price: { description: "Пустая строка скрывает цену" },
		externalUrl: { description: "Пустая строка скрывает ссылку «Сайт плагина»" },
		imageCount: { control: { type: "range", min: 0, max: 5, step: 1 } }
	},
	args: {
		name: "Плагин",
		description: "Описание плагина для карточки в каталоге",
		price: "990 ₽",
		externalUrl: "https://example.org",
		imageCount: 2,
		admin: true
	}
}

export default meta

type Story = StoryObj<typeof PluginCardDemo>

export const Interactive: Story = {}

export const NoImages: Story = withNoControls({
	args: { imageCount: 0, admin: false }
})

export const WithActions: Story = withNoControls({
	args: { admin: true }
})
