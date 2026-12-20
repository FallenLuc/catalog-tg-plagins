import { getImageFileError } from "./imageFile.helper"

function makeFile(type: string, size: number): File {
	const file = new File([""], "image", { type })
	Object.defineProperty(file, "size", { value: size })

	return file
}

describe("getImageFileError", () => {
	it("принимает jpeg, png и webp", () => {
		expect(getImageFileError(makeFile("image/jpeg", 100))).toBeNull()
		expect(getImageFileError(makeFile("image/png", 100))).toBeNull()
		expect(getImageFileError(makeFile("image/webp", 100))).toBeNull()
	})

	it("отклоняет неподдерживаемый тип", () => {
		expect(getImageFileError(makeFile("image/gif", 100))).toBe(
			"Поддерживаются только JPEG, PNG и WebP"
		)
	})

	it("пропускает файл ровно на границе 5 МиБ", () => {
		expect(getImageFileError(makeFile("image/png", 5 * 1024 * 1024))).toBeNull()
	})

	it("отклоняет файл больше 5 МиБ", () => {
		expect(getImageFileError(makeFile("image/png", 5 * 1024 * 1024 + 1))).toBe(
			"Файл не должен превышать 5 МиБ"
		)
	})
})
