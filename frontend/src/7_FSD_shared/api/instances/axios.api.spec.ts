import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"
import type { AxiosResponse } from "axios"
import { apiAxiosClient, toApiError } from "./axios.api"

describe("toApiError", () => {
	it("извлекает код, сообщение и поля из тела ответа", () => {
		const error = toApiError({
			isAxiosError: true,
			message: "Request failed",
			response: {
				status: 400,
				data: {
					error: {
						code: API_ERROR_CODES.invalidCredentials,
						message: "bad",
						fields: { a: "b" }
					}
				}
			}
		})

		expect(error).toBeInstanceOf(ApiError)
		expect(error.status).toBe(400)
		expect(error.code).toBe("invalid_credentials")
		expect(error.message).toBe("bad")
		expect(error.fields).toEqual({ a: "b" })
	})

	it("берёт сообщение axios, когда тело ответа пустое", () => {
		const error = toApiError({
			isAxiosError: true,
			message: "Request failed with status code 500",
			response: { status: 500, data: {} }
		})

		expect(error.status).toBe(500)
		expect(error.message).toBe("Request failed with status code 500")
		expect(error.code).toBeUndefined()
	})

	it("для сетевой ошибки проставляет networkCode", () => {
		const error = toApiError({
			isAxiosError: true,
			message: "Network Error",
			code: "ERR_NETWORK"
		})

		expect(error.networkCode).toBe("ERR_NETWORK")
		expect(error.status).toBeUndefined()
	})

	it("оборачивает обычную ошибку", () => {
		const error = toApiError(new Error("boom"))

		expect(error).toBeInstanceOf(ApiError)
		expect(error.message).toBe("boom")
	})

	it("возвращает fallback для не-ошибки", () => {
		expect(toApiError("строка").message).toBe("Ошибка запроса")
	})
})

describe("apiAxiosClient response interceptor", () => {
	const handler = apiAxiosClient.interceptors.response.handlers?.[0]

	it("пропускает успешный ответ как есть", () => {
		const response = { data: "ok" } as AxiosResponse

		expect(handler?.fulfilled(response)).toBe(response)
	})

	it("преобразует ошибку ответа в ApiError", async () => {
		await expect(handler?.rejected?.(new Error("boom"))).rejects.toBeInstanceOf(ApiError)
	})
})
