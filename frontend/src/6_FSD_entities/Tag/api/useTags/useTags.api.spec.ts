import { makeQueryClientWrapper } from "@mocks/renderWithQueryClient"
import { renderHook, waitFor } from "@testing-library/react"
import { makeTag, makeTagDto } from "../../mocks/tag.mock"
import { getTags } from "../tag/tag.api"
import { useTags } from "./useTags.api"

jest.mock("../tag/tag.api", () => ({
	getTags: jest.fn()
}))

const getTagsMock = jest.mocked(getTags)

describe("useTags", () => {
	it("возвращает отмапленные теги", async () => {
		getTagsMock.mockResolvedValue([makeTagDto(), makeTagDto({ id: 2, text: "Второй" })])
		const { wrapper } = makeQueryClientWrapper()

		const { result } = renderHook(() => useTags(), { wrapper })

		await waitFor(() => expect(result.current.isSuccess).toBe(true))

		expect(getTagsMock).toHaveBeenCalled()
		expect(result.current.data).toEqual([makeTag(), makeTag({ id: "2", text: "Второй" })])
	})
})
