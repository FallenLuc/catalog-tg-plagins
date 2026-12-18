import { dynamicRoute, staticRoute } from "./getRoute.helper"

describe("staticRoute", () => {
	it("возвращает путь и функцию to без аргументов", () => {
		const route = staticRoute("/plugins")

		expect(route.path).toBe("/plugins")
		expect(route.to()).toBe("/plugins")
	})
})

describe("dynamicRoute", () => {
	it("строит путь через переданный builder", () => {
		const route = dynamicRoute("/plugins/:id", path => (id: string) => path.replace(":id", id))

		expect(route.path).toBe("/plugins/:id")
		expect(route.to("42")).toBe("/plugins/42")
	})
})
