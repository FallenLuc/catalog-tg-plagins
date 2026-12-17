import { Z_INDEX } from "@constants/zIndex.constant"
import type { TagWriteDtoType } from "@entities/Tag"
import { Flex, Modal, Spin } from "antd"
import { Suspense } from "react"
import { TagForm } from "../TagForm/TagForm.lazy"

type TagFormModalProps = {
	open: boolean
	title: string
	submitText: string
	isSubmitting: boolean
	loading?: boolean
	initialValues?: TagWriteDtoType | null
	onClose: () => void
	onSubmit: (values: TagWriteDtoType) => Promise<unknown>
}

function FormLoader() {
	return (
		<Flex
			align="center"
			justify="center"
			style={{ padding: "var(--gap-l)" }}
		>
			<Spin />
		</Flex>
	)
}

export function TagFormModal({
	open,
	title,
	submitText,
	isSubmitting,
	loading = false,
	initialValues = null,
	onClose,
	onSubmit
}: TagFormModalProps) {
	return (
		<Modal
			destroyOnHidden
			maskTransitionName=""
			open={open}
			styles={{
				mask: { zIndex: Z_INDEX.modalOverlay },
				wrapper: { zIndex: Z_INDEX.modalOverlay }
			}}
			title={title}
			footer={null}
			onCancel={onClose}
			transitionName=""
		>
			{open &&
				(loading ?
					<FormLoader />
				:	<Suspense fallback={<FormLoader />}>
						<TagForm
							initialValues={initialValues}
							isSubmitting={isSubmitting}
							submitText={submitText}
							onSubmit={onSubmit}
							onSuccess={onClose}
						/>
					</Suspense>)}
		</Modal>
	)
}
