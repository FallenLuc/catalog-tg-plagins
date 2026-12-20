import { LoginOutlined, LogoutOutlined, ReloadOutlined } from "@ant-design/icons"
import { useAuthorization } from "@processes/Authorization"
import { Button, message } from "antd"
import { useState } from "react"
import { getLogoutErrorMessage } from "../../model/helpers/authError/authError.helper"
import { LoginModal } from "../LoginModal/LoginModal"

export function AuthButton() {
	const [isModalOpen, setIsModalOpen] = useState(false)
	const {
		isAdmin,
		isSessionPending,
		isSessionError,
		refetchSession,
		login,
		logout,
		isLoginPending,
		isLogoutPending
	} = useAuthorization()

	const handleLogout = async () => {
		try {
			await logout()
		} catch (error) {
			message.error(getLogoutErrorMessage(error))
			void refetchSession()
		}
	}

	if (isSessionPending) {
		return (
			<Button
				aria-label="Загрузка сессии"
				disabled
				loading
				type="primary"
			>
				Загрузка
			</Button>
		)
	}

	if (isSessionError) {
		return (
			<Button
				icon={<ReloadOutlined />}
				onClick={() => void refetchSession()}
				type="primary"
			>
				Повторить
			</Button>
		)
	}

	if (isAdmin) {
		return (
			<Button
				icon={<LogoutOutlined />}
				loading={isLogoutPending}
				onClick={() => void handleLogout()}
				type="primary"
			>
				Выйти
			</Button>
		)
	}

	return (
		<>
			<Button
				icon={<LoginOutlined />}
				onClick={() => setIsModalOpen(true)}
				type="primary"
			>
				Войти
			</Button>

			<LoginModal
				isPending={isLoginPending}
				onClose={() => setIsModalOpen(false)}
				onSubmit={login}
				open={isModalOpen}
			/>
		</>
	)
}
