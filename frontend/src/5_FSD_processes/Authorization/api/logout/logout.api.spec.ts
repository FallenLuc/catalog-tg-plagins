import { requestAxios } from "@api/helpers/requestAxios.helper"
import { logoutRequest } from "./logout.api"

jest.mock("@api/helpers/requestAxios.helper", () => ({
	requestAxios: jest.fn()
}))

const requestAxiosMock = jest.mocked(requestAxios)

describe("logout.api", () => {
	it("logoutRequest отправляет POST без тела", () => {
		logoutRequest()

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "POST",
			path: "/auth/logout"
		})
	})
})
