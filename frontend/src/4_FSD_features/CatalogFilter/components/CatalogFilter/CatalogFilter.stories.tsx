import { mockTags } from "@_storybook/mocks/handlers"
import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { RestrictionDecorator } from "@decorators/storybook/Restriction.decorator"
import { makeTagDto } from "@entities/Tag/mocks/tag.mock"
import { makeCatalogFilter } from "@features/CatalogFilter/mocks/catalogFilter.mock"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import { StoreProvider } from "@providers/StoreProvider"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { CatalogFilter } from "./CatalogFilter"

const TAGS = [
	makeTagDto({ id: 1, text: "Новинки" }),
	makeTagDto({ id: 2, text: "Скидки" }),
	makeTagDto({ id: 3, text: "Популярное" }),
	makeTagDto({ id: 4, text: "Бесплатные" })
]

const TAG_TEXTS = TAGS.map(tag => tag.text)
const TAG_ID_BY_TEXT: Record<string, string> = Object.fromEntries(
	TAGS.map(tag => [tag.text, String(tag.id)] as const)
)

type CatalogFilterArgs = {
	search: string
	selectedTags: string[]
}

function CatalogFilterDemo({ search, selectedTags }: CatalogFilterArgs) {
	return (
		<StoreProvider
			initialState={{ catalogFilter: makeCatalogFilter({ search, tags: selectedTags }) }}
		>
			<CatalogFilter />
		</StoreProvider>
	)
}

const meta: Meta<typeof CatalogFilterDemo> = {
	title: "features/CatalogFilter",
	component: CatalogFilterDemo,
	decorators: [CenterDecorator, RestrictionDecorator("large")],
	parameters: { msw: { handlers: [mockTags(TAGS)] } },
	argTypes: {
		search: { table: { disable: true } },
		selectedTags: {
			options: TAG_TEXTS,
			mapping: TAG_ID_BY_TEXT,
			control: { type: "check" }
		}
	},
	args: {
		search: "",
		selectedTags: []
	}
}

export default meta

type Story = StoryObj<typeof CatalogFilterDemo>

export const Interactive: Story = {}

export const Prefilled: Story = withNoControls({
	args: {
		search: "плагин",
		selectedTags: ["Новинки", "Популярное"]
	}
})
