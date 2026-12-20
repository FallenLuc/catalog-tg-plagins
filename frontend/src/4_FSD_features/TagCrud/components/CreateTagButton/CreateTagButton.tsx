import { PlusOutlined } from "@ant-design/icons"
import { Button } from "antd"
import { useState } from "react"
import { useTagCrud } from "../../model/hooks/useTagCrud/useTagCrud.hook"
import { TagFormModal } from "../TagFormModal/TagFormModal"

export function CreateTagButton() {
	const [open, setOpen] = useState(false)
	const { createTag, isCreatePending } = useTagCrud()

	return (
		<>
			<Button
				icon={<PlusOutlined />}
				type="primary"
				onClick={() => setOpen(true)}
			>
				Создать тег
			</Button>

			<TagFormModal
				isSubmitting={isCreatePending}
				open={open}
				submitText="Создать"
				title="Создать тег"
				onClose={() => setOpen(false)}
				onSubmit={createTag}
			/>
		</>
	)
}
