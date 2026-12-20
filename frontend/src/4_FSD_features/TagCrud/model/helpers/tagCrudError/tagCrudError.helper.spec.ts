import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import { getTagCrudErrorMessage } from "./tagCrudError.helper"

describe("getTagCrudErrorMessage", () => {
	it("возвращает сообщение о конфликте названия", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.tagTextConflict })

		expect(getTagCrudErrorMessage(error)).toBe("Тег с таким названием уже существует")
	})

	it("возвращает сообщение о ненайденном теге", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.tagNotFound })

		expect(getTagCrudErrorMessage(error)).toBe("Тег не найден")
	})

	it("возвращает сообщение о сети", () => {
		const error = new ApiError("bad", { networkCode: "ERR_NETWORK" })

		expect(getTagCrudErrorMessage(error)).toBe(
			"Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		)
	})

	it("возвращает fallback для неизвестной ошибки", () => {
		expect(getTagCrudErrorMessage("строка")).toBe(
			"Не удалось выполнить действие с тегом. Попробуйте ещё раз"
		)
	})
})
