import { PluginCardDetails, usePlugin } from "@entities/Plugin"
import { Loader } from "@ui/Loader"
import { Alert, Empty } from "antd"
import { useParams } from "react-router-dom"
import styles from "./PluginPage.module.scss"

function PluginPage() {
	const { id } = useParams<{ id: string }>()
	const { data: plugin, isPending, isError, error } = usePlugin(id ?? "")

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
				<PluginCardDetails plugin={plugin} />
			:	<Empty description="Плагин не найден" />}
		</main>
	)
}

export default PluginPage
