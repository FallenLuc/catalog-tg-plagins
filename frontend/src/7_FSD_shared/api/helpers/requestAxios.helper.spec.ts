import { apiAxiosClient } from "@api/instances/axios.api"
import { requestAxios } from "./requestAxios.helper"

jest.mock("@api/instances/axios.api", () => ({
	apiAxiosClient: { request: jest.fn() }
}))

const requestMock = jest.mocked(apiAxiosClient.request)

describe("requestAxios", () => {
	beforeEach(() => {
		requestMock.mockReset()
	})

	it("возвращает data из ответа для GET-запроса", async () => {
		requestMock.mockResolvedValue({ data: { items: [] } })

		const result = await requestAxios({ method: "GET", path: "/plugins", params: { q: "a" } })

		expect(result).toEqual({ items: [] })
		expect(requestMock).toHaveBeenCalledWith({
			method: "GET",
			url: "/plugins",
			params: { q: "a" },
			data: undefined,
			headers: undefined
		})
	})

	it("не передаёт тело и заголовки для DELETE", async () => {
		requestMock.mockResolvedValue({ data: undefined })

		await requestAxios({ method: "DELETE", path: "/plugins/42" })

		expect(requestMock).toHaveBeenCalledWith({
			method: "DELETE",
			url: "/plugins/42",
			params: undefined,
			data: undefined,
			headers: undefined
		})
	})

	it("передаёт JSON-тело и Content-Type для json", async () => {
		requestMock.mockResolvedValue({ data: {} })
		const body = { text: "Новинки" }

		await requestAxios({ method: "POST", bodyType: "json", path: "/admin/tags", body })

		expect(requestMock).toHaveBeenCalledWith({
			method: "POST",
			url: "/admin/tags",
			params: undefined,
			data: body,
			headers: { "Content-Type": "application/json" }
		})
	})

	it("собирает FormData из payload и файлов для multipart", async () => {
		requestMock.mockResolvedValue({ data: {} })
		const fileA = new File(["a"], "a.png", { type: "image/png" })
		const fileB = new File(["b"], "b.png", { type: "image/png" })
		const payload = { name: "Плагин" }

		await requestAxios({
			method: "POST",
			bodyType: "multipart",
			path: "/plugins",
			body: { payload, files: [fileA, fileB] }
		})

		const [call] = requestMock.mock.calls[0]
		const form = call.data as FormData

		expect(form.get("payload")).toBe(JSON.stringify(payload))
		expect(form.getAll("files")).toEqual([fileA, fileB])
		expect(call.headers).toBeUndefined()
	})

	it("multipart без файлов кладёт только payload", async () => {
		requestMock.mockResolvedValue({ data: {} })

		await requestAxios({
			method: "PUT",
			bodyType: "multipart",
			path: "/plugins/42",
			body: { payload: { name: "Плагин" } }
		})

		const [call] = requestMock.mock.calls[0]
		const form = call.data as FormData

		expect(form.get("payload")).toBe(JSON.stringify({ name: "Плагин" }))
		expect(form.getAll("files")).toEqual([])
	})
})
