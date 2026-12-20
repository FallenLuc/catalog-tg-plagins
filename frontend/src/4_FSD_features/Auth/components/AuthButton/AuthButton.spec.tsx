import { renderWithProviders } from "@helpers/renderWithProviders/renderWithProviders.helper"
import { useAuthorization } from "@processes/Authorization"
import { fireEvent, screen } from "@testing-library/react"
import { AuthButton } from "./AuthButton"

jest.mock("@processes/Authorization", () => ({
	useAuthorization: jest.fn()
}))

const useAuthorizationMock = jest.mocked(useAuthorization)

function mockAuthorization(overrides: Partial<ReturnType<typeof useAuthorization>> = {}) {
	useAuthorizationMock.mockReturnValue({
		role: "guest",
		isAdmin: false,
		isAuthenticated: false,
		isSessionPending: false,
		isSessionError: false,
		refetchSession: jest.fn(),
		login: jest.fn(),
		logout: jest.fn(),
		isLoginPending: false,
		isLogoutPending: false,
		...overrides
	})
}

describe("AuthButton", () => {
	beforeEach(() => {
		useAuthorizationMock.mockReset()
	})

	it("показывает загрузку, пока сессия проверяется", () => {
		mockAuthorization({ isSessionPending: true })

		renderWithProviders(<AuthButton />)

		expect(screen.getByLabelText("Загрузка сессии")).toBeInTheDocument()
	})

	it("показывает кнопку входа для гостя", () => {
		mockAuthorization()

		renderWithProviders(<AuthButton />)

		expect(screen.getByRole("button", { name: "Войти" })).toBeInTheDocument()
	})

	it("открывает модалку входа с формой по клику на «Войти»", async () => {
		mockAuthorization()

		renderWithProviders(<AuthButton />)

		fireEvent.click(screen.getByRole("button", { name: "Войти" }))

		expect(await screen.findByText("Вход")).toBeInTheDocument()
		expect(await screen.findByPlaceholderText("Логин")).toBeInTheDocument()
	})

	it("показывает кнопку выхода для админа и вызывает logout", () => {
		const logout = jest.fn().mockResolvedValue(undefined)
		mockAuthorization({ isAdmin: true, logout })

		renderWithProviders(<AuthButton />)

		fireEvent.click(screen.getByRole("button", { name: "Выйти" }))

		expect(logout).toHaveBeenCalled()
	})

	it("показывает кнопку повтора при ошибке сессии", () => {
		mockAuthorization({ isSessionError: true })

		renderWithProviders(<AuthButton />)

		expect(screen.getByRole("button", { name: "Повторить" })).toBeInTheDocument()
	})
})
