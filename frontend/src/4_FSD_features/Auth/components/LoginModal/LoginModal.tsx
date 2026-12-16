import type { LoginCredentials } from "@processes/Authorization"
import { Flex, Modal, Spin } from "antd"
import { Suspense } from "react"
import { LoginForm } from "../LoginForm/LoginForm.lazy"

type LoginModalProps = {
	open: boolean
	isPending: boolean
	onClose: () => void
	onSubmit: (credentials: LoginCredentials) => Promise<unknown>
}

export function LoginModal({ open, isPending, onClose, onSubmit }: LoginModalProps) {
	return (
		<Modal
			maskTransitionName=""
			open={open}
			title="Вход"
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
					<LoginForm
						isPending={isPending}
						onClose={onClose}
						onSubmit={onSubmit}
					/>
				</Suspense>
			)}
		</Modal>
	)
}
