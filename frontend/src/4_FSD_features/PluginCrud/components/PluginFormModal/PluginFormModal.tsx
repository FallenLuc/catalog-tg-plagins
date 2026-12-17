import { Z_INDEX } from "@constants/zIndex.constant"
import type { PluginDtoType, PluginWriteDtoType } from "@entities/Plugin"
import { Flex, Modal, Spin } from "antd"
import { Suspense } from "react"
import { PluginForm } from "../PluginForm/PluginForm.lazy"

type PluginFormModalProps = {
	open: boolean
	title: string
	submitText: string
	isSubmitting: boolean
	loading?: boolean
	initialValues?: PluginDtoType | null
	onClose: () => void
	onSubmit: (payload: PluginWriteDtoType, files: File[]) => Promise<unknown>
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

export function PluginFormModal({
	open,
	title,
	submitText,
	isSubmitting,
	loading = false,
	initialValues = null,
	onClose,
	onSubmit
}: PluginFormModalProps) {
	return (
		<Modal
			destroyOnHidden
			maskTransitionName=""
			open={open}
			title={title}
			footer={null}
			width={720}
			zIndex={Z_INDEX.modalOverlay}
			onCancel={onClose}
			transitionName=""
		>
			{open &&
				(loading ?
					<FormLoader />
				:	<Suspense fallback={<FormLoader />}>
						<PluginForm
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
