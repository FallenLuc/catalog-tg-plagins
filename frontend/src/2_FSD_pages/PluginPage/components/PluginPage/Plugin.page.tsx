import { PluginCardDetails } from "@entities/Plugin"
import { useParams } from "react-router-dom"
import styles from "./PluginPage.module.scss"

function PluginPage() {
	const { id } = useParams<{ id: string }>()

	return (
		<main className={styles.page}>
			<PluginCardDetails id={id ?? ""} />
		</main>
	)
}

export default PluginPage
