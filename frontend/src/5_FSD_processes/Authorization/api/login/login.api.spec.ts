import { requestAxios } from "@api/helpers/requestAxios.helper"
import { loginRequest } from "./login.api"

jest.mock("@api/helpers/requestAxios.helper", () => ({
	requestAxios: jest.fn()
}))

const requestAxiosMock = jest.mocked(requestAxios)

describe("login.api", () => {
	it("loginRequest отправляет учётные данные как JSON", () => {
		const credentials = { username: "admin", password: "secret" }

		loginRequest(credentials)

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "POST",
			bodyType: "json",
			path: "/auth/login",
			body: credentials
		})
	})
})
