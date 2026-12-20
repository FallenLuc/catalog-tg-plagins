import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { ROLES, type RoleType } from "@entities/Session"
import type { Decorator } from "@storybook/react"
import { useQueryClient } from "@tanstack/react-query"
import { useEffect, type ReactNode } from "react"

type SessionRoleSetterProps = {
	role: RoleType
	children: ReactNode
}

function SessionRoleSetter({ role, children }: SessionRoleSetterProps) {
	const queryClient = useQueryClient()

	if (queryClient.getQueryData(QUERY_KEYS.session.all) === undefined) {
		queryClient.setQueryData(QUERY_KEYS.session.all, { role })
	}

	useEffect(() => {
		queryClient.setQueryData(QUERY_KEYS.session.all, { role })
	}, [queryClient, role])

	return <>{children}</>
}

export const SessionRoleDecorator: Decorator = (Story, context) => {
	const role = context.args.admin === true ? ROLES.Admin : ROLES.Guest

	return (
		<SessionRoleSetter role={role}>
			<Story />
		</SessionRoleSetter>
	)
}
