import { makePlugin } from "@entities/Plugin/mocks/plugin.mock"
import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { screen } from "@testing-library/react"
import { PluginList } from "./PluginList"

describe("PluginList", () => {
	it("показывает пустое состояние", () => {
		renderWithProviders(<PluginList plugins={[]} />)

		expect(screen.getByText("Плагины не найдены")).toBeInTheDocument()
	})

	it("рендерит карточки всех плагинов", () => {
		renderWithProviders(
			<PluginList
				plugins={[
					makePlugin({ id: "1", name: "Первый" }),
					makePlugin({ id: "2", name: "Второй" })
				]}
			/>
		)

		expect(screen.getByRole("link", { name: "Первый" })).toBeInTheDocument()
		expect(screen.getByRole("link", { name: "Второй" })).toBeInTheDocument()
	})

	it("прокидывает действия в каждую карточку", () => {
		renderWithProviders(
			<PluginList
				plugins={[makePlugin({ id: "1", name: "Первый" })]}
				renderActions={plugin => <button type="button">Удалить {plugin.name}</button>}
			/>
		)

		expect(screen.getByRole("button", { name: "Удалить Первый" })).toBeInTheDocument()
	})
})
