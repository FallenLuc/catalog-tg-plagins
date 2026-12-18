import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { createTag, deleteTag, updateTag } from "@entities/Tag"
import { makeAdminTagDto, makeTagWriteDto } from "@entities/Tag/mocks/tag.mock"
import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { act, renderHook, waitFor } from "@testing-library/react"
import { useTagCrud } from "./useTagCrud.hook"

jest.mock("@entities/Tag", () => ({
	createTag: jest.fn(),
	updateTag: jest.fn(),
	deleteTag: jest.fn()
}))

const createTagMock = jest.mocked(createTag)
const updateTagMock = jest.mocked(updateTag)
const deleteTagMock = jest.mocked(deleteTag)

describe("useTagCrud", () => {
	beforeEach(() => {
		createTagMock.mockReset()
		updateTagMock.mockReset()
		deleteTagMock.mockReset()
	})

	it("createTag вызывает api и инвалидирует теги и плагины", async () => {
		const body = makeTagWriteDto()
		createTagMock.mockResolvedValue(makeAdminTagDto())
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => useTagCrud(), { wrapper })

		await act(() => result.current.createTag(body))

		expect(createTagMock).toHaveBeenCalledWith(body, expect.anything())
		await waitFor(() => {
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.tags.all })
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.plugins.all })
		})
	})

	it("updateTag передаёт id и инвалидирует кеш", async () => {
		const body = makeTagWriteDto()
		updateTagMock.mockResolvedValue(makeAdminTagDto())
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => useTagCrud(), { wrapper })

		await act(() => result.current.updateTag({ id: "42", body }))

		expect(updateTagMock).toHaveBeenCalledWith("42", body)
		await waitFor(() =>
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.tags.all })
		)
	})

	it("deleteTag вызывает api и инвалидирует кеш", async () => {
		deleteTagMock.mockResolvedValue(undefined)
		const { wrapper, queryClient } = makeQueryClientWrapper()
		const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries")

		const { result } = renderHook(() => useTagCrud(), { wrapper })

		await act(() => result.current.deleteTag("42"))

		expect(deleteTagMock).toHaveBeenCalledWith("42", expect.anything())
		await waitFor(() =>
			expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: QUERY_KEYS.plugins.all })
		)
	})
})
