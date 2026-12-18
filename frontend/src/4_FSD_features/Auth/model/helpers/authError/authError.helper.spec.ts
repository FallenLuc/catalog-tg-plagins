import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import { getLoginErrorMessage, getLogoutErrorMessage } from "./authError.helper"

describe("getLoginErrorMessage", () => {
	it("возвращает сообщение для неверных учётных данных", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.invalidCredentials })

		expect(getLoginErrorMessage(error)).toBe("Неверный логин или пароль")
	})

	it("возвращает сообщение для отклонённого источника", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.originForbidden })

		expect(getLoginErrorMessage(error)).toBe(
			"Не удалось выполнить запрос: сервер отклонил источник запроса"
		)
	})

	it("возвращает сообщение о сети", () => {
		const error = new ApiError("bad", { networkCode: "ERR_NETWORK" })

		expect(getLoginErrorMessage(error)).toBe(
			"Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		)
	})

	it("возвращает исходное сообщение ошибки", () => {
		expect(getLoginErrorMessage(new ApiError("что-то пошло не так"))).toBe(
			"что-то пошло не так"
		)
	})

	it("возвращает fallback для неизвестной ошибки", () => {
		expect(getLoginErrorMessage(new Error("boom"))).toBe("Не удалось войти. Попробуйте ещё раз")
		expect(getLoginErrorMessage("строка")).toBe("Не удалось войти. Попробуйте ещё раз")
	})
})

describe("getLogoutErrorMessage", () => {
	it("возвращает сообщение для отклонённого источника", () => {
		const error = new ApiError("bad", { code: API_ERROR_CODES.originForbidden })

		expect(getLogoutErrorMessage(error)).toBe(
			"Не удалось выполнить выход: сервер отклонил источник запроса"
		)
	})

	it("возвращает сообщение о сети", () => {
		const error = new ApiError("bad", { networkCode: "ERR_NETWORK" })

		expect(getLogoutErrorMessage(error)).toBe("Не удалось выйти: нет соединения с сервером")
	})

	it("возвращает fallback для неизвестной ошибки", () => {
		expect(getLogoutErrorMessage("строка")).toBe("Не удалось выйти. Попробуйте ещё раз")
	})
})
