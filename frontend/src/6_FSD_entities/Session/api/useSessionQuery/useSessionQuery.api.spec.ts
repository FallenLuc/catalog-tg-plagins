import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makeSession } from "../../mocks/session.mock"
import { ROLES } from "../../constant/ROLES"
import { getSession } from "../session/session.api"
import { useSessionQuery } from "./useSessionQuery.api"

jest.mock("../session/session.api", () => ({
	getSession: jest.fn()
}))

const getSessionMock = jest.mocked(getSession)

describe("useSessionQuery", () => {
	it("возвращает текущую сессию", async () => {
		getSessionMock.mockResolvedValue(makeSession(ROLES.Admin))
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useSessionQuery(), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getSessionMock).toHaveBeenCalled()
		expect(result.current.data).toEqual(makeSession(ROLES.Admin))
	})
})
