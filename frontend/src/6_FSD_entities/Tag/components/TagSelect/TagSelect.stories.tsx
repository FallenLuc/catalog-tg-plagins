import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { RestrictionDecorator } from "@decorators/storybook/Restriction.decorator"
import { makeTag } from "@entities/Tag/mocks/tag.mock"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fn } from "storybook/test"
import { TagSelect } from "./TagSelect"

const TAGS = [
	makeTag({ id: "1", text: "Новинки" }),
	makeTag({ id: "2", text: "Скидки" }),
	makeTag({ id: "3", text: "Популярное" }),
	makeTag({ id: "4", text: "Бесплатные" })
]

const TAG_TEXTS = TAGS.map(tag => tag.text)
const TAG_ID_BY_TEXT: Record<string, string> = Object.fromEntries(
	TAGS.map(tag => [tag.text, tag.id] as const)
)

const meta: Meta<typeof TagSelect> = {
	title: "entities/TagSelect",
	component: TagSelect,
	decorators: [CenterDecorator, RestrictionDecorator("default")],
	argTypes: {
		tags: { table: { disable: true } },
		className: { table: { disable: true } },
		value: {
			options: TAG_TEXTS,
			mapping: TAG_ID_BY_TEXT,
			control: { type: "check" }
		}
	},
	args: {
		tags: TAGS,
		value: [],
		loading: false,
		placeholder: "Фильтр по тегам",
		className: "story-select",
		onChange: fn()
	}
}

export default meta

type Story = StoryObj<typeof TagSelect>

export const Interactive: Story = {}

export const Selected: Story = withNoControls({
	args: { value: ["Новинки", "Скидки", "Популярное", "Бесплатные"] }
})
