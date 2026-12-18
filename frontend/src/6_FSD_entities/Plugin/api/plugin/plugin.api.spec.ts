import { requestAxios } from "@api/helpers/requestAxios.helper"
import { makePluginWriteDto } from "../../mocks/plugin.mock"
import { createPlugin, deletePlugin, getPluginById, getPlugins, updatePlugin } from "./plugin.api"

jest.mock("@api/helpers/requestAxios.helper", () => ({
	requestAxios: jest.fn()
}))

const requestAxiosMock = jest.mocked(requestAxios)

describe("plugin.api", () => {
	beforeEach(() => {
		requestAxiosMock.mockReset()
	})

	describe("getPlugins", () => {
		it("запрашивает список без параметров по умолчанию", () => {
			getPlugins()

			expect(requestAxiosMock).toHaveBeenCalledWith({
				method: "GET",
				path: "/plugins",
				params: {}
			})
		})

		it("маппит фильтр в параметры запроса", () => {
			getPlugins({ search: "abc", tags: ["1", "2"], page: 3 })

			expect(requestAxiosMock).toHaveBeenCalledWith({
				method: "GET",
				path: "/plugins",
				params: { q: "abc", tag_ids: ["1", "2"], page: "3" }
			})
		})

		it("не пишет page, когда он равен 1", () => {
			getPlugins({ page: 1 })

			expect(requestAxiosMock).toHaveBeenCalledWith({
				method: "GET",
				path: "/plugins",
				params: {}
			})
		})
	})

	it("getPluginById запрашивает один плагин", () => {
		getPluginById("42")

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "GET",
			path: "/plugins/42"
		})
	})

	it("createPlugin отправляет multipart", () => {
		const files = [new File(["x"], "a.png", { type: "image/png" })]
		const body = makePluginWriteDto()

		createPlugin(body, files)

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "POST",
			bodyType: "multipart",
			path: "/plugins",
			body: { payload: body, files }
		})
	})

	it("updatePlugin отправляет PUT на id", () => {
		const files = [new File(["x"], "a.png", { type: "image/png" })]
		const body = makePluginWriteDto()

		updatePlugin("42", body, files)

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "PUT",
			bodyType: "multipart",
			path: "/plugins/42",
			body: { payload: body, files }
		})
	})

	it("deletePlugin отправляет DELETE на id", () => {
		deletePlugin("42")

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "DELETE",
			path: "/plugins/42"
		})
	})
})
