import type { RouteId } from "@config/router"
import type { RoleType } from "@entities/Session"
import { CatalogPage } from "@pages/CatalogPage"
import { ForbiddenPage } from "@pages/ForbiddenPage"
import { NotFoundPage } from "@pages/NotFoundPage"
import { PluginPage } from "@pages/PluginPage"
import { type ComponentType } from "react"

export type PageConfig = {
	Page: ComponentType
	allowedRoles?: readonly [RoleType, ...RoleType[]]
}

export const pagesConfig = {
	catalog: { Page: CatalogPage },
	plugin: { Page: PluginPage },
	forbidden: { Page: ForbiddenPage },
	notfound: { Page: NotFoundPage }
} satisfies Record<RouteId, PageConfig>
