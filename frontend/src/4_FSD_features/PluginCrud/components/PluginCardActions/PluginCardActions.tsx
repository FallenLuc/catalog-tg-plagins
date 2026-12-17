import type { PluginType } from "@entities/Plugin"
import { ROLES, useSessionQuery } from "@entities/Session"
import { DeletePluginButton } from "../DeletePluginButton/DeletePluginButton"
import { EditPluginButton } from "../EditPluginButton/EditPluginButton"

type PluginCardActionsProps = {
	plugin: PluginType
	onDeleted?: () => void
}

export function PluginCardActions({ plugin, onDeleted }: PluginCardActionsProps) {
	const { data: session } = useSessionQuery()

	if (session?.role !== ROLES.Admin) {
		return null
	}

	return (
		<>
			<EditPluginButton plugin={plugin} />
			<DeletePluginButton
				plugin={plugin}
				onDeleted={onDeleted}
			/>
		</>
	)
}
