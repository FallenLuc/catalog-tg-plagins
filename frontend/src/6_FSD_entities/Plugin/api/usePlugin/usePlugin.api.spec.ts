import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makePlugin, makePluginDto } from "../../mocks/plugin.mock"
import { getPluginById } from "../plugin/plugin.api"
import { usePlugin } from "./usePlugin.api"

jest.mock("../plugin/plugin.api", () => ({
	getPluginById: jest.fn()
}))

const getPluginByIdMock = jest.mocked(getPluginById)

describe("usePlugin", () => {
	it("возвращает отмапленный плагин", async () => {
		getPluginByIdMock.mockResolvedValue(makePluginDto())
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => usePlugin("42"), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getPluginByIdMock).toHaveBeenCalledWith("42")
		expect(result.current.data).toEqual(makePlugin())
	})

	it("не запрашивает при пустом id", () => {
		const { wrapper } = makeQueryClientWrapper()

		renderHook(() => usePlugin(""), { wrapper })

		expect(getPluginByIdMock).not.toHaveBeenCalled()
	})
})
