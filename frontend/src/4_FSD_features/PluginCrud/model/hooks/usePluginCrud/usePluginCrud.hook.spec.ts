import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { createPlugin, deletePlugin, updatePlugin } from "@entities/Plugin"
import { makePluginDto, makePluginWriteDto } from "@entities/Plugin/mocks/plugin.mock"
import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { act, renderHook, waitFor } from "@testing-library/react"
import { usePluginCrud } from "./usePluginCrud.hook"

jest.mock("@entities/Plugin", () => ({
	createPlugin: jest.fn(),
	updatePlugin: jest.fn(),
	deletePlugin: jest.fn()
}))

const createPluginMock = jest.mocked(createPlugin)
const updatePluginMock = jest.mocked(updatePlugin)
const deletePluginMock = jest.mocked(deletePlugin)

describe("usePluginCrud", () => {
	beforeEach(() => {
		createPluginMock.mockReset()
		updatePluginMock.mockReset()
		deletePluginMock.mockReset()
	})

	it("createPlugin вызывает api и инвалидирует список плагинов", async () => {
		const body = makePluginWriteDto()
		const files = [new File(["x"], "a.png", { type: "image/png" })]
		createPluginMock.mockResolvedValue(makePluginDto())
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => usePluginCrud(), { wrapper })

		await act(() => result.current.createPlugin({ body, files }))

		expect(createPluginMock).toHaveBeenCalledWith(body, files)
		await waitFor(() =>
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.plugins.all })
		)
	})

	it("updatePlugin передаёт id и инвалидирует список", async () => {
		const body = makePluginWriteDto()
		const files = [new File(["x"], "a.png", { type: "image/png" })]
		updatePluginMock.mockResolvedValue(makePluginDto())
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => usePluginCrud(), { wrapper })

		await act(() => result.current.updatePlugin({ id: "42", body, files }))

		expect(updatePluginMock).toHaveBeenCalledWith("42", body, files)
		await waitFor(() =>
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.plugins.all })
		)
	})

	it("deletePlugin вызывает api и инвалидирует список", async () => {
		deletePluginMock.mockResolvedValue(undefined)
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => usePluginCrud(), { wrapper })

		await act(() => result.current.deletePlugin("42"))

		expect(deletePluginMock).toHaveBeenCalledWith("42", expect.anything())
		await waitFor(() =>
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.plugins.all })
		)
	})
})
