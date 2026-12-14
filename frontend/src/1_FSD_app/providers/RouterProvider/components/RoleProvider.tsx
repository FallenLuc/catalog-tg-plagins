import { routes } from "@config/router"
import { type RoleType } from "@entities/Session"
import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"

type RequireRoleProps = {
	allow: readonly RoleType[]
	children: ReactNode
}

export function RequireRole({ allow, children }: RequireRoleProps) {
	if (!allow.includes("guest")) {
		// TODO связать с апи
		return (
			<Navigate
				to={routes.forbidden.to()}
				replace
			/>
		)
	}

	return <>{children}</>
}
