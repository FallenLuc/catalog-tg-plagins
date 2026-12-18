import { withQueryClient } from "@decorators/testing/QueryClient.decorator"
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
		const { wrapper } = withQueryClient()

		const { result } = renderHook(() => useAdminPlugin("42", true), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getPluginByIdMock).toHaveBeenCalledWith("42")
		expect(result.current.data).toEqual(dto)
	})

	it("не запрашивает, когда enabled=false", () => {
		const { wrapper } = withQueryClient()

		renderHook(() => useAdminPlugin("42", false), { wrapper })

		expect(getPluginByIdMock).not.toHaveBeenCalled()
	})

	it("не запрашивает при пустом id", () => {
		const { wrapper } = withQueryClient()

		renderHook(() => useAdminPlugin("", true), { wrapper })

		expect(getPluginByIdMock).not.toHaveBeenCalled()
	})
})
