import type { PluginDtoType } from "@entities/Plugin"
import type { UploadFile } from "antd"
import type { PluginFormValues } from "../../types/pluginForm.types"
import { buildPluginWritePayload, mapPluginToFormValues } from "./pluginForm.helper"

describe("mapPluginToFormValues", () => {
	it("преобразует DTO в значения формы", () => {
		const dto: PluginDtoType = {
			id: 1,
			name: "Плагин",
			description: "Описание",
			external_url: "https://example.com",
			price: "990 ₽",
			tags: [
				{ id: 2, text: "a" },
				{ id: 3, text: "b" }
			],
			images: [{ id: 5, url: "/media/5.png" }]
		}

		expect(mapPluginToFormValues(dto)).toEqual({
			name: "Плагин",
			description: "Описание",
			external_url: "https://example.com",
			price: "990 ₽",
			tag_ids: ["2", "3"],
			images: [{ uid: "5", name: "image-5", status: "done", url: "/media/5.png" }]
		})
	})

	it("подставляет пустую строку вместо null external_url", () => {
		const dto: PluginDtoType = {
			id: 1,
			name: "",
			description: "",
			external_url: null,
			price: "",
			tags: [],
			images: []
		}

		expect(mapPluginToFormValues(dto).external_url).toBe("")
	})
})

describe("buildPluginWritePayload", () => {
	it("оборачивает payload и переносит новые файлы", () => {
		const fileA = new File(["a"], "a.png", { type: "image/png" })
		const values: PluginFormValues = {
			name: "  Плагин  ",
			description: "описание",
			external_url: "  https://example.com  ",
			price: " 990 ",
			tag_ids: ["2", "3"],
			images: [
				{ uid: "new-1", originFileObj: fileA } as UploadFile,
				{ uid: "7" } as UploadFile
			]
		}

		const { payload, files } = buildPluginWritePayload(values)

		expect(files).toEqual([fileA])
		expect(payload).toEqual({
			name: "Плагин",
			description: "описание",
			external_url: "https://example.com",
			price: "990",
			tag_ids: [2, 3],
			images: [{ file_index: 0 }, { id: 7 }]
		})
	})

	it("преобразует пустой external_url в null", () => {
		const values: PluginFormValues = {
			name: "n",
			description: "",
			external_url: "   ",
			price: "p",
			tag_ids: [],
			images: []
		}

		expect(buildPluginWritePayload(values).payload.external_url).toBeNull()
	})
})
