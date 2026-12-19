import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { fn } from "storybook/test"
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
