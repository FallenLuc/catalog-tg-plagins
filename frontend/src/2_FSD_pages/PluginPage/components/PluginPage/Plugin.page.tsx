import { routes } from "@config/router"
import { PluginCardDetails, usePlugin } from "@entities/Plugin"
import { PluginCardActions } from "@features/PluginCrud"
import { Loader } from "@ui/Loader"
import { Alert, Empty } from "antd"
import { useNavigate, useParams } from "react-router-dom"
import styles from "./PluginPage.module.scss"

function PluginPage() {
	const { id } = useParams<{ id: string }>()
	const navigate = useNavigate()
	const { data: plugin, isPending, isError, error } = usePlugin(id ?? "")

	const handleDeleted = () => {
		navigate(routes.catalog.to())
	}

	return (
		<main className={styles.page}>
			{isPending ?
				<Loader />
			: isError ?
				<Alert
					message="Не удалось загрузить плагин"
					description={error?.message}
					showIcon
					type="error"
				/>
			: plugin ?
				<PluginCardDetails
					plugin={plugin}
					actions={
						<PluginCardActions
							plugin={plugin}
							onDeleted={handleDeleted}
						/>
					}
				/>
			:	<Empty description="Плагин не найден" />}
		</main>
	)
}

export default PluginPage
