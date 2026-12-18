import { render, screen } from "@testing-library/react"
import { Loader } from "./Loader"

describe("Loader", () => {
	it("показывает статус загрузки и подпись", () => {
		render(<Loader />)

		expect(screen.getByRole("status")).toBeInTheDocument()
		expect(screen.getByText("Загружаем…")).toBeInTheDocument()
	})
})
