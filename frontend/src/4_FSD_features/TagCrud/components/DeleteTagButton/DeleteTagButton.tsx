import { DeleteOutlined } from "@ant-design/icons"
import { Z_INDEX } from "@constants/zIndex.constant"
import type { TagType } from "@entities/Tag"
import { Button, message, Modal, Typography } from "antd"
import { useState } from "react"
import { getTagCrudErrorMessage } from "../../model/helpers/tagCrudError.helper"
import { useTagCrud } from "../../model/hooks/useTagCrud.hook"

type DeleteTagButtonProps = {
	tag: TagType
}

export function DeleteTagButton({ tag }: DeleteTagButtonProps) {
	const [open, setOpen] = useState(false)
	const { deleteTag, isDeletePending } = useTagCrud()

	const handleConfirm = async () => {
		try {
			await deleteTag(tag.id)
			setOpen(false)
		} catch (error) {
			message.error(getTagCrudErrorMessage(error))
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
				styles={{
					mask: { zIndex: Z_INDEX.modalOverlay },
					wrapper: { zIndex: Z_INDEX.modalOverlay }
				}}
				title="Удалить тег"
				onCancel={() => setOpen(false)}
				onOk={handleConfirm}
			>
				<Typography.Text>Удалить тег «{tag.text}»?</Typography.Text>
			</Modal>
		</>
	)
}
