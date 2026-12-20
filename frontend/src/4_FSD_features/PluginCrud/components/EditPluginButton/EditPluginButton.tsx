import { EditOutlined } from "@ant-design/icons"
import { useAdminPlugin, type PluginType } from "@entities/Plugin"
import { Button } from "antd"
import { useState } from "react"
import { usePluginCrud } from "../../model/hooks/usePluginCrud/usePluginCrud.hook"
import { PluginFormModal } from "../PluginFormModal/PluginFormModal"

type EditPluginButtonProps = {
	plugin: PluginType
}

export function EditPluginButton({ plugin }: EditPluginButtonProps) {
	const [open, setOpen] = useState(false)
	const { updatePlugin, isUpdatePending } = usePluginCrud()
	const { data, isPending, isFetching } = useAdminPlugin(plugin.id, open)

	const loading = isPending || isFetching

	return (
		<>
			<Button
				icon={<EditOutlined />}
				onClick={() => setOpen(true)}
			/>

			<PluginFormModal
				initialValues={data ?? null}
				isSubmitting={isUpdatePending}
				loading={loading}
				open={open}
				submitText="Сохранить"
				title="Редактировать плагин"
				onClose={() => setOpen(false)}
				onSubmit={(payload, files) => updatePlugin({ id: plugin.id, body: payload, files })}
			/>
		</>
	)
}
