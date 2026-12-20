import type { ReactNode } from "react"
import { MemoryRouter } from "react-router-dom"

/**
 * Декоратор с роутером в памяти (аналог storybook-декоратора `RouterDecorator`).
 */
export function withRouter(initialEntries: string[] = ["/"]) {
	const wrapper = ({ children }: { children: ReactNode }) => (
		<MemoryRouter initialEntries={initialEntries}>{children}</MemoryRouter>
	)

	return { wrapper }
}
