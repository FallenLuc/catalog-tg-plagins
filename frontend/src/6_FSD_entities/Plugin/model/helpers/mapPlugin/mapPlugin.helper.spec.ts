import { mapPlugin, mapPluginList } from "./mapPlugin.helper"

describe("mapPlugin", () => {
	it("преобразует DTO плагина в доменную модель", () => {
		const dto = {
			id: 12,
			name: "Плагин",
			description: "Описание",
			external_url: "https://example.com",
			price: "990 ₽",
			tags: [{ id: 1, text: "тег" }],
			images: [{ id: 3, url: "/media/1.png" }]
		}

		expect(mapPlugin(dto)).toEqual({
			id: "12",
			name: "Плагин",
			description: "Описание",
			external_url: "https://example.com",
			price: "990 ₽",
			tags: [{ id: "1", text: "тег" }],
			images: [{ id: "3", url: "/media/1.png" }]
		})
	})

	it("оставляет external_url равным null", () => {
		const dto = {
			id: 1,
			name: "Плагин",
			description: "",
			external_url: null,
			price: "0 ₽",
			tags: [],
			images: []
		}

		expect(mapPlugin(dto).external_url).toBeNull()
	})
})

describe("mapPluginList", () => {
	it("маппит items и переносит total и pageSize", () => {
		const dto = {
			items: [
				{
					id: 1,
					name: "a",
					description: "",
					external_url: null,
					price: "",
					tags: [],
					images: []
				},
				{
					id: 2,
					name: "b",
					description: "",
					external_url: null,
					price: "",
					tags: [],
					images: []
				}
			],
			page: 1,
			page_size: 20,
			total: 42
		}

		expect(mapPluginList(dto)).toEqual({
			items: [
				{
					id: "1",
					name: "a",
					description: "",
					external_url: null,
					price: "",
					tags: [],
					images: []
				},
				{
					id: "2",
					name: "b",
					description: "",
					external_url: null,
					price: "",
					tags: [],
					images: []
				}
			],
			total: 42,
			pageSize: 20
		})
	})
})
