import { makePlugin } from "@entities/Plugin/mocks/plugin.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { screen } from "@testing-library/react"
import { PluginCard } from "./PluginCard"

describe("PluginCard", () => {
	it("рендерит ссылку на карточку, описание, цену и кнопку покупки", () => {
		renderWithProviders(
			<PluginCard
				plugin={makePlugin({ name: "Тест", description: "Описание", price: "100 ₽" })}
			/>
		)

		expect(screen.getByRole("link", { name: "Тест" })).toHaveAttribute("href", "/plugins/1")
		expect(screen.getByText("Описание")).toBeInTheDocument()
		expect(screen.getByText("100 ₽")).toBeInTheDocument()
		expect(screen.getByText("Купить")).toBeInTheDocument()
	})

	it("не показывает ссылку на сайт при пустом external_url", () => {
		renderWithProviders(<PluginCard plugin={makePlugin({ external_url: null })} />)

		expect(screen.queryByText("Сайт плагина")).not.toBeInTheDocument()
	})

	it("показывает ссылку на сайт и слот действий", () => {
		renderWithProviders(
			<PluginCard
				plugin={makePlugin({ external_url: "https://example.org" })}
				actions={<span>Действия</span>}
			/>
		)

		expect(screen.getByText("Сайт плагина")).toHaveAttribute("href", "https://example.org")
		expect(screen.getByText("Действия")).toBeInTheDocument()
	})
})
