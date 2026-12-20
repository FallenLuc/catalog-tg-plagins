import { QueryClientDecorator } from "@decorators/storybook/QueryClient.decorator"
import { RouterDecorator } from "@decorators/storybook/Router.decorator"
import { StyleDecorator } from "@decorators/storybook/Style.decorator"
import { mswLoader } from "msw-storybook-addon/csf3"

import type { Preview } from "@storybook/react"

const preview: Preview = {
	parameters: {
		layout: "fullscreen",
		backgrounds: {
			values: [
				{ name: "Dark", value: "#292929" },
				{ name: "Light", value: "#e5e5e5" }
			],
			default: "Dark"
		},
		controls: {
			// Обработчики событий (onClose, onSubmit, onChange, ...) и служебные
			// пропсы не являются состоянием компонента — убираем их из Controls.
			exclude: /^(on[A-Z]|className|classNames|children|data-testid)/
		}
	},
	loaders: [mswLoader()],
	decorators: [StyleDecorator, QueryClientDecorator(), RouterDecorator]
}

export default preview
