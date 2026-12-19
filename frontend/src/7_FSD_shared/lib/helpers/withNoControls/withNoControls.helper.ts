type AnyStory = { parameters?: Record<string, unknown> }

/**
 * Отключает панель Controls у истории, которая показывает зафиксированное
 * состояние (Edit / Submitting / Loading и т.п.).
 *
 * Такие истории нельзя менять через контролы — «песочницей» с контролами
 * остаётся только Default-история компонента.
 *
 * @example
 * export const Submitting: Story = withNoControls({ args: { isSubmitting: true } })
 */
export function withNoControls<T>(story: T): T {
	const parameters = (story as AnyStory).parameters

	return {
		...story,
		parameters: {
			...parameters,
			controls: { disable: true }
		}
	} as T
}
