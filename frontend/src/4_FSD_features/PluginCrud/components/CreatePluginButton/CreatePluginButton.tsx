import { PlusOutlined } from "@ant-design/icons"
import { Button } from "antd"
import { useState } from "react"
import { usePluginCrud } from "../../model/hooks/usePluginCrud/usePluginCrud.hook"
import { PluginFormModal } from "../PluginFormModal/PluginFormModal"

export function CreatePluginButton() {
	const [open, setOpen] = useState(false)
	const { createPlugin, isCreatePending } = usePluginCrud()

	return (
		<>
			<Button
				icon={<PlusOutlined />}
				type="primary"
				onClick={() => setOpen(true)}
			>
				Создать плагин
			</Button>

			<PluginFormModal
				isSubmitting={isCreatePending}
				open={open}
				submitText="Создать"
				title="Создать плагин"
				onClose={() => setOpen(false)}
				onSubmit={(payload, files) => createPlugin({ body: payload, files })}
			/>
		</>
	)
}
