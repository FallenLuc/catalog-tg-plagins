import type { Decorator } from "@storybook/react"

type RestrictionSize = "narrow" | "default" | "large"

const SIZE_CLASS: Record<RestrictionSize, string> = {
	narrow: "restriction-container-narrow",
	default: "restriction-container",
	large: "restriction-container-large"
}

/**
 * Ограничивает ширину стори, чтобы компонент показывался так же,
 * как на странице (карточка — узко, панель фильтра — широко и т.п.).
 */
export const RestrictionDecorator =
	(size: RestrictionSize = "default"): Decorator =>
	Story => (
		<div className={SIZE_CLASS[size]}>
			<Story />
		</div>
	)
