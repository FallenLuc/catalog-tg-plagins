import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makePluginList, makePluginListDto } from "../../mocks/plugin.mock"
import { getPlugins } from "../plugin/plugin.api"
import { usePlugins } from "./usePlugins.api"

jest.mock("../plugin/plugin.api", () => ({
	getPlugins: jest.fn()
}))

const getPluginsMock = jest.mocked(getPlugins)

describe("usePlugins", () => {
	it("запрашивает с фильтром и возвращает отмапленный список", async () => {
		getPluginsMock.mockResolvedValue(makePluginListDto({ total: 5 }))
		const { wrapper, queryClient } = makeQueryClientWrapper()

		const { result } = renderHook(() => usePlugins({ search: "a", tags: ["1"], page: 2 }), {
			wrapper
		})

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getPluginsMock).toHaveBeenCalledWith({ search: "a", tags: ["1"], page: 2 })
		expect(result.current.data).toEqual(makePluginList({ total: 5 }))
		expect(queryClient.getQueryData(QUERY_KEYS.plugins.list("a", ["1"], 2))).toEqual(
			makePluginListDto({ total: 5 })
		)
	})
})
