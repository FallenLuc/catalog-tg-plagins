import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { Loader } from "./Loader"

const meta: Meta<typeof Loader> = {
	title: "shared/Loader",
	component: Loader,
	decorators: [CenterDecorator]
}

export default meta

type Story = StoryObj<typeof Loader>

export const Default: Story = {}
