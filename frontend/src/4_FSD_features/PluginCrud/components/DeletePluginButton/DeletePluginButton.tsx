import { DeleteOutlined } from "@ant-design/icons"
import { Z_INDEX } from "@constants/zIndex.constant"
import type { PluginType } from "@entities/Plugin"
import { Button, message, Modal, Typography } from "antd"
import { useState } from "react"
import { getPluginCrudErrorMessage } from "../../model/helpers/pluginCrudError/pluginCrudError.helper"
import { usePluginCrud } from "../../model/hooks/usePluginCrud/usePluginCrud.hook"

type DeletePluginButtonProps = {
	plugin: PluginType
	onDeleted?: () => void
}

export function DeletePluginButton({ plugin, onDeleted }: DeletePluginButtonProps) {
	const [open, setOpen] = useState(false)
	const { deletePlugin, isDeletePending } = usePluginCrud()

	const handleConfirm = async () => {
		try {
			await deletePlugin(plugin.id)
			setOpen(false)
			onDeleted?.()
		} catch (error) {
			message.error(getPluginCrudErrorMessage(error))
		}
	}

	return (
		<>
			<Button
				danger
				icon={<DeleteOutlined />}
				onClick={() => setOpen(true)}
			/>

			<Modal
				cancelText="Отмена"
				confirmLoading={isDeletePending}
				okButtonProps={{ danger: true }}
				okText="Удалить"
				open={open}
				title="Удалить плагин"
				zIndex={Z_INDEX.modalOverlay}
				onCancel={() => setOpen(false)}
				onOk={handleConfirm}
			>
				<Typography.Text>Удалить плагин «{plugin.name}»?</Typography.Text>
			</Modal>
		</>
	)
}
