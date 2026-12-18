import { generatePath } from "react-router-dom"
import { dynamicRoute, staticRoute } from "./helpers/getRoute/getRoute.helper"

export const routes = {
	catalog: staticRoute("/"),

	plugin: dynamicRoute(
		"/plugins/:id",
		pattern => (id: string) => generatePath(pattern, { id: id })
	),

	forbidden: staticRoute("/403"),
	notfound: staticRoute("*")
} as const

export type RouteId = keyof typeof routes
