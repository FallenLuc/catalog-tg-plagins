import { requestAxios } from "@api/helpers/requestAxios.helper"
import { makeTagWriteDto } from "../../mocks/tag.mock"
import { createTag, deleteTag, getAdminTagById, getTags, updateTag } from "./tag.api"

jest.mock("@api/helpers/requestAxios.helper", () => ({
	requestAxios: jest.fn()
}))

const requestAxiosMock = jest.mocked(requestAxios)

describe("tag.api", () => {
	beforeEach(() => {
		requestAxiosMock.mockReset()
	})

	it("getTags запрашивает справочник тегов", () => {
		getTags()

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "GET",
			path: "/tags"
		})
	})

	it("getAdminTagById запрашивает один тег", () => {
		getAdminTagById("42")

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "GET",
			path: "/admin/tags/42"
		})
	})

	it("createTag отправляет JSON на создание", () => {
		const body = makeTagWriteDto()

		createTag(body)

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "POST",
			bodyType: "json",
			path: "/admin/tags",
			body
		})
	})

	it("updateTag отправляет PUT на id", () => {
		const body = makeTagWriteDto()

		updateTag("42", body)

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "PUT",
			bodyType: "json",
			path: "/admin/tags/42",
			body
		})
	})

	it("deleteTag отправляет DELETE на id", () => {
		deleteTag("42")

		expect(requestAxiosMock).toHaveBeenCalledWith({
			method: "DELETE",
			path: "/admin/tags/42"
		})
	})
})
