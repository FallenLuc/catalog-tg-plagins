import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makeAdminTagDto } from "../../mocks/tag.mock"
import { getAdminTagById } from "../tag/tag.api"
import { useAdminTag } from "./useAdminTag.api"

jest.mock("../tag/tag.api", () => ({
	getAdminTagById: jest.fn()
}))

const getAdminTagByIdMock = jest.mocked(getAdminTagById)

describe("useAdminTag", () => {
	it("возвращает тег с telegram_channel_id", async () => {
		const dto = makeAdminTagDto({ telegram_channel_id: "123" })
		getAdminTagByIdMock.mockResolvedValue(dto)
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useAdminTag("42", true), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getAdminTagByIdMock).toHaveBeenCalledWith("42")
		expect(result.current.data).toEqual(dto)
	})

	it("не запрашивает, когда enabled=false", () => {
		const { wrapper } = makeQueryClientWrapper()

		renderHook(() => useAdminTag("42", false), { wrapper })

		expect(getAdminTagByIdMock).not.toHaveBeenCalled()
	})
})
