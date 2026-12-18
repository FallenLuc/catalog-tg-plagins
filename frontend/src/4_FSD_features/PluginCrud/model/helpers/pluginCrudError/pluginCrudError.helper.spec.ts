import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import { getPluginCrudErrorMessage, getPluginCrudFieldErrors } from "./pluginCrudError.helper"

describe("getPluginCrudErrorMessage", () => {
	it("возвращает сообщение для ненайденного плагина", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.pluginNotFound })

		expect(getPluginCrudErrorMessage(error)).toBe("Плагин не найден")
	})

	it("возвращает сообщение для слишком большого файла", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.fileTooLarge })

		expect(getPluginCrudErrorMessage(error)).toBe("Файл не должен превышать 5 МиБ")
	})

	it("возвращает сообщение о сети", () => {
		const error = new ApiError("bad", { networkCode: "ERR_NETWORK" })

		expect(getPluginCrudErrorMessage(error)).toBe(
			"Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		)
	})

	it("возвращает fallback для неизвестной ошибки", () => {
		expect(getPluginCrudErrorMessage("строка")).toBe(
			"Не удалось выполнить действие с плагином. Попробуйте ещё раз"
		)
	})
})

describe("getPluginCrudFieldErrors", () => {
	it("возвращает только ошибки известных полей", () => {
		const error = new ApiError("bad", {
			code: API_ERROR_CODES.pluginNotFound,
			fields: { name: "пустое имя", price: "нет цены", unknown: "лишнее" }
		})

		expect(getPluginCrudFieldErrors(error)).toEqual([
			{ field: "name", message: "пустое имя" },
			{ field: "price", message: "нет цены" }
		])
	})

	it("возвращает пустой массив для не-ApiError", () => {
		expect(getPluginCrudFieldErrors("строка")).toEqual([])
		expect(getPluginCrudFieldErrors(new Error("boom"))).toEqual([])
	})

	it("возвращает пустой массив, если полей нет", () => {
		expect(getPluginCrudFieldErrors(new ApiError("bad", { fields: {} }))).toEqual([])
	})
})
