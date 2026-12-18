import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { useSessionQuery } from "@entities/Session"
import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { act, renderHook } from "@testing-library/react"
import { loginRequest } from "../../../api/login/login.api"
import { logoutRequest } from "../../../api/logout/logout.api"
import { useAuthorization } from "./useAuthorization.hook"

jest.mock("@entities/Session", () => ({
	ROLES: { Guest: "guest", Admin: "admin" },
	useSessionQuery: jest.fn()
}))
jest.mock("../../../api/login/login.api", () => ({
	loginRequest: jest.fn()
}))
jest.mock("../../../api/logout/logout.api", () => ({
	logoutRequest: jest.fn()
}))

const useSessionQueryMock = jest.mocked(useSessionQuery)
const loginRequestMock = jest.mocked(loginRequest)
const logoutRequestMock = jest.mocked(logoutRequest)

function mockSession(role: "guest" | "admin") {
	useSessionQueryMock.mockReturnValue({
		data: { role }
	} as unknown as ReturnType<typeof useSessionQuery>)
}

describe("useAuthorization", () => {
	beforeEach(() => {
		useSessionQueryMock.mockReset()
		loginRequestMock.mockReset()
		logoutRequestMock.mockReset()
	})

	it("определяет админа по роли сессии", () => {
		mockSession("admin")
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAuthorization(), { wrapper })

		expect(result.current.role).toBe("admin")
		expect(result.current.isAdmin).toBe(true)
		expect(result.current.isAuthenticated).toBe(true)
	})

	it("определяет гостя по роли сессии", () => {
		mockSession("guest")
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAuthorization(), { wrapper })

		expect(result.current.role).toBe("guest")
		expect(result.current.isAdmin).toBe(false)
		expect(result.current.isAuthenticated).toBe(false)
	})

	it("login вызывает loginRequest и кладёт сессию в кеш", async () => {
		mockSession("guest")
		loginRequestMock.mockResolvedValue({ role: "admin" })
		const { wrapper, queryClient } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAuthorization(), { wrapper })

		await act(() => result.current.login({ username: "admin", password: "secret" }))

		expect(loginRequestMock).toHaveBeenCalledWith(
			{ username: "admin", password: "secret" },
			expect.anything()
		)
		expect(queryClient.getQueryData(QUERY_KEYS.session.all)).toEqual({ role: "admin" })
	})

	it("logout вызывает logoutRequest и сбрасывает сессию в гостя", async () => {
		mockSession("admin")
		logoutRequestMock.mockResolvedValue(undefined)
		const { wrapper, queryClient } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAuthorization(), { wrapper })

		await act(() => result.current.logout())

		expect(logoutRequestMock).toHaveBeenCalled()
		expect(queryClient.getQueryData(QUERY_KEYS.session.all)).toEqual({ role: "guest" })
	})
})
