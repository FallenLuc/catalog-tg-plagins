import { ApiError } from "./ApiError.error"

describe("ApiError", () => {
	it("является ошибкой и имеет имя ApiError", () => {
		const error = new ApiError("bad")

		expect(error).toBeInstanceOf(Error)
		expect(error).toBeInstanceOf(ApiError)
		expect(error.name).toBe("ApiError")
		expect(error.message).toBe("bad")
	})

	it("хранит статус, код, поля и сетевой код", () => {
		const error = new ApiError("bad", {
			status: 400,
			code: "invalid_credentials",
			fields: { username: "пусто" },
			networkCode: "ERR_NETWORK"
		})

		expect(error.status).toBe(400)
		expect(error.code).toBe("invalid_credentials")
		expect(error.fields).toEqual({ username: "пусто" })
		expect(error.networkCode).toBe("ERR_NETWORK")
	})

	it("подставляет пустой объект полей по умолчанию", () => {
		expect(new ApiError("bad").fields).toEqual({})
		expect(new ApiError("bad", { status: 500 }).fields).toEqual({})
	})
})
