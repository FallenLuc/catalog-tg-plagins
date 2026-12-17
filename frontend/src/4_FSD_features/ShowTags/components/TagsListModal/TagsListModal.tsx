import { Z_INDEX } from "@constants/zIndex.constant"
import type { TagType } from "@entities/Tag"
import { Flex, Modal, Spin } from "antd"
import { Suspense, type ReactNode } from "react"
import { TagsList } from "../TagsList/TagsList.lazy"

type TagsListModalProps = {
	open: boolean
	onClose: () => void
	createButton: ReactNode
	renderItemActions: (tag: TagType) => ReactNode[]
}

export function TagsListModal({
	open,
	onClose,
	createButton,
	renderItemActions
}: TagsListModalProps) {
	return (
		<Modal
			maskTransitionName=""
			open={open}
			styles={{
				mask: { zIndex: Z_INDEX.modal },
				wrapper: { zIndex: Z_INDEX.modal }
			}}
			title="Теги"
			footer={null}
			onCancel={onClose}
			transitionName=""
		>
			{open && (
				<Suspense
					fallback={
						<Flex
							align="center"
							justify="center"
							style={{ padding: "var(--gap-l)" }}
						>
							<Spin />
						</Flex>
					}
				>
					<TagsList
						createButton={createButton}
						renderItemActions={renderItemActions}
					/>
				</Suspense>
			)}
		</Modal>
	)
}
