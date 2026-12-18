import { EditOutlined } from "@ant-design/icons"
import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { type TagType, useAdminTag } from "@entities/Tag"
import { useQueryClient } from "@tanstack/react-query"
import { Button } from "antd"
import { useState } from "react"
import { useTagCrud } from "../../model/hooks/useTagCrud/useTagCrud.hook"
import { TagFormModal } from "../TagFormModal/TagFormModal"

type EditTagButtonProps = {
	tag: TagType
}

export function EditTagButton({ tag }: EditTagButtonProps) {
	const queryClient = useQueryClient()
	const [open, setOpen] = useState(false)
	const { updateTag, isUpdatePending } = useTagCrud()
	const { data, isPending, isFetching } = useAdminTag(tag.id, open)

	const loading = isPending || isFetching

	const handleClose = () => {
		setOpen(false)
		queryClient.removeQueries({ queryKey: QUERY_KEYS.adminTags.byId(tag.id) })
	}

	return (
		<>
			<Button
				icon={<EditOutlined />}
				onClick={() => setOpen(true)}
			/>

			<TagFormModal
				initialValues={
					data ? { text: data.text, telegram_channel_id: data.telegram_channel_id } : null
				}
				isSubmitting={isUpdatePending}
				loading={loading}
				open={open}
				submitText="Сохранить"
				title="Редактировать тег"
				onClose={handleClose}
				onSubmit={values => updateTag({ id: tag.id, body: values })}
			/>
		</>
	)
}
