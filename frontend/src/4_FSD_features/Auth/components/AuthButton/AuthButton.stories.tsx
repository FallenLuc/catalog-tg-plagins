import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { ROLES } from "@entities/Session"
import { mockSession, mockSessionError, mockSessionPending } from "@_storybook/mocks/handlers"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { AuthButton } from "./AuthButton"

const meta: Meta<typeof AuthButton> = {
	title: "features/AuthButton",
	component: AuthButton,
	decorators: [CenterDecorator]
}

export default meta

type Story = StoryObj<typeof AuthButton>

export const Guest: Story = {
	parameters: { msw: { handlers: [mockSession(ROLES.Guest)] } }
}

export const Admin: Story = {
	parameters: { msw: { handlers: [mockSession(ROLES.Admin)] } }
}

export const Pending: Story = {
	parameters: { msw: { handlers: [mockSessionPending()] } }
}

export const Error: Story = {
	parameters: { msw: { handlers: [mockSessionError()] } }
}
