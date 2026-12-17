import { AdminPanel } from "@widgets/AdminPanel"
import { PluginCatalog } from "@widgets/PluginCatalog"
import styles from "./CatalogPage.module.scss"

function CatalogPage() {
	return (
		<main className={styles.page}>
			<AdminPanel />
			<PluginCatalog />
		</main>
	)
}

export default CatalogPage
