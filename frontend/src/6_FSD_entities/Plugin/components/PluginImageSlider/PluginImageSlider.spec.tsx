import { makePluginImage } from "@entities/Plugin/mocks/plugin.mock"
import { fireEvent, render, screen } from "@testing-library/react"
import { PluginImageSlider } from "./PluginImageSlider"

describe("PluginImageSlider", () => {
	it("показывает заглушку, когда изображений нет", () => {
		render(
			<PluginImageSlider
				images={[]}
				name="Плагин"
			/>
		)

		expect(screen.queryByRole("img")).not.toBeInTheDocument()
	})

	it("рендерит изображения с alt-именем плагина", () => {
		const images = [
			makePluginImage({ id: "1", url: "/media/1.png" }),
			makePluginImage({ id: "2", url: "/media/2.png" })
		]

		const { container } = render(
			<PluginImageSlider
				images={images}
				name="Плагин"
			/>
		)

		// Carousel (react-slick) клонирует слайды, поэтому проверяем по DOM,
		// а не по роли (клоны скрыты через aria-hidden).
		const imgs = Array.from(container.querySelectorAll("img"))

		expect(imgs.map(img => img.getAttribute("src"))).toEqual(
			expect.arrayContaining(["/media/1.png", "/media/2.png"])
		)
		imgs.forEach(img => expect(img).toHaveAttribute("alt", "Плагин"))
	})

	it("показывает фолбэк, если изображение не загрузилось", () => {
		const { container } = render(
			<PluginImageSlider
				images={[makePluginImage({ id: "1", url: "/broken.png" })]}
				name="Плагин"
			/>
		)

		Array.from(container.querySelectorAll("img")).forEach(img => fireEvent.error(img))

		expect(container.querySelector("img")).not.toBeInTheDocument()
		expect(container.querySelector(".fallback")).toBeInTheDocument()
	})
})
