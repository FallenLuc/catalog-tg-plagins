import { mapTag } from "./mapTag.helper"

describe("mapTag", () => {
	it("преобразует DTO тега в доменную модель", () => {
		expect(mapTag({ id: 7, text: "Новинки" })).toEqual({ id: "7", text: "Новинки" })
	})
})
