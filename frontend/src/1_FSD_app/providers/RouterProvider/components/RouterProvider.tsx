import { type RouteId, routes } from "@config/router"
import { ROLES } from "@entities/Session"
import { useRoutes } from "react-router"
import type { RouteObject } from "react-router-dom"
import { SiteLayout } from "../../../layouts/SiteLayout"
import { type PageConfig, pagesConfig } from "../model/config/pages.config"
import { RequireRole } from "./RoleProvider"

function buildPageRoute(id: RouteId): RouteObject {
	const { Page, allowedRoles }: PageConfig = pagesConfig[id]

	return {
		id,
		path: routes[id].path,
		element: (
			<RequireRole allow={allowedRoles || [ROLES.Guest]}>
				<Page />
			</RequireRole>
		)
	}
}

const routeIds = Object.keys(routes) as RouteId[]

const appRoutes: RouteObject[] = [
	{
		element: <SiteLayout />,
		children: [...routeIds.map(buildPageRoute)]
	}
]

export function RouterProvider() {
	return useRoutes(appRoutes)
}
