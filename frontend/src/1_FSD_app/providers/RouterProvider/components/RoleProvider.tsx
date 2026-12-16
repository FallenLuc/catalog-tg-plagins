import { routes } from "@config/router"
import { type RoleType, useSessionQuery } from "@entities/Session"
import { Loader } from "@ui/Loader"
import { Alert, Button, Flex } from "antd"
import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"

type RequireRoleProps = {
	allow: readonly [RoleType, ...RoleType[]]
	children: ReactNode
}

export function RequireRole({ allow, children }: RequireRoleProps) {
	const { data, isPending, isError, refetch } = useSessionQuery()

	if (isPending) {
		return <Loader />
	}

	if (isError) {
		return (
			<Flex
				align="center"
				justify="center"
			>
				<Alert
					showIcon
					type="error"
					title="Не удалось определить права доступа"
					description="Проверьте подключение и попробуйте снова."
					action={
						<Button
							danger
							size="small"
							onClick={() => void refetch()}
						>
							Повторить
						</Button>
					}
				/>
			</Flex>
		)
	}

	const role = data?.role
	if (role && allow.includes(role)) {
		return <>{children}</>
	}

	return (
		<Navigate
			to={routes.forbidden.to()}
			replace
		/>
	)
}
