import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makePluginDto } from "../../mocks/plugin.mock"
import { getPluginById } from "../plugin/plugin.api"
import { useAdminPlugin } from "./useAdminPlugin.api"

jest.mock("../plugin/plugin.api", () => ({
	getPluginById: jest.fn()
}))

const getPluginByIdMock = jest.mocked(getPluginById)

describe("useAdminPlugin", () => {
	it("возвращает исходный dto без маппинга", async () => {
		const dto = makePluginDto()
		getPluginByIdMock.mockResolvedValue(dto)
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAdminPlugin("42", true), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getPluginByIdMock).toHaveBeenCalledWith("42")
		expect(result.current.data).toEqual(dto)
	})

	it("не запрашивает, когда enabled=false", () => {
		const { wrapper } = makeQueryClientWrapper()

		renderHook(() => useAdminPlugin("42", false), { wrapper })

		expect(getPluginByIdMock).not.toHaveBeenCalled()
	})

	it("не запрашивает при пустом id", () => {
		const { wrapper } = makeQueryClientWrapper()

		renderHook(() => useAdminPlugin("", true), { wrapper })

		expect(getPluginByIdMock).not.toHaveBeenCalled()
	})
})
