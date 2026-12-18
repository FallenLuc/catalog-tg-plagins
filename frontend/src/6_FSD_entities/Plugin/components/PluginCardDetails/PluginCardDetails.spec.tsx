import { makePlugin } from "@entities/Plugin/mocks/plugin.mock"
import { render, screen } from "@testing-library/react"
import { PluginCardDetails } from "./PluginCardDetails"

describe("PluginCardDetails", () => {
	it("рендерит заголовок, цену, описание и кнопку покупки", () => {
		render(
			<PluginCardDetails
				plugin={makePlugin({ name: "Тест", price: "100 ₽", description: "Описание" })}
			/>
		)

		expect(screen.getByRole("heading", { level: 1, name: "Тест" })).toBeInTheDocument()
		expect(screen.getByText("100 ₽")).toBeInTheDocument()
		expect(screen.getByText("Описание")).toBeInTheDocument()
		expect(screen.getByText("Купить")).toBeInTheDocument()
	})

	it("не показывает сайт при пустом external_url", () => {
		render(<PluginCardDetails plugin={makePlugin({ external_url: null })} />)

		expect(screen.queryByText("Сайт плагина")).not.toBeInTheDocument()
	})
})
