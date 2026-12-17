import type { TagType } from "@entities/Tag"
import { Button } from "antd"
import { useState, type ReactNode } from "react"
import { TagsListModal } from "../TagsListModal/TagsListModal"

type ShowTagsProps = {
	createButton: ReactNode
	renderItemActions: (tag: TagType) => ReactNode[]
}

export function ShowTags({ createButton, renderItemActions }: ShowTagsProps) {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				type="primary"
				onClick={() => setOpen(true)}
			>
				Показать теги
			</Button>

			<TagsListModal
				createButton={createButton}
				open={open}
				renderItemActions={renderItemActions}
				onClose={() => setOpen(false)}
			/>
		</>
	)
}
