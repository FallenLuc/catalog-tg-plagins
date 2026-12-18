import { makeTag } from "@entities/Tag/mocks/tag.mock"
import { render, screen } from "@testing-library/react"
import { TagSelect } from "./TagSelect"

describe("TagSelect", () => {
	it("показывает плейсхолдер", () => {
		render(
			<TagSelect
				tags={[makeTag()]}
				value={[]}
				onChange={jest.fn()}
				placeholder="Фильтр по тегам"
			/>
		)

		expect(screen.getByText("Фильтр по тегам")).toBeInTheDocument()
	})

	it("отображает выбранные значения", () => {
		render(
			<TagSelect
				tags={[makeTag()]}
				value={["1"]}
				onChange={jest.fn()}
			/>
		)

		expect(screen.getByText("Новинки")).toBeInTheDocument()
	})
})
