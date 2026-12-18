import { requestAxios } from "@api/helpers/requestAxios.helper"
import { getSession } from "./session.api"

jest.mock("@api/helpers/requestAxios.helper", () => ({
	requestAxios: jest.fn()
}))

const requestAxiosMock = jest.mocked(requestAxios)

describe("session.api", () => {
	it("getSession запрашивает текущую сессию", () => {
		getSession()

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "GET",
			path: "/auth/session"
		})
	})
})
