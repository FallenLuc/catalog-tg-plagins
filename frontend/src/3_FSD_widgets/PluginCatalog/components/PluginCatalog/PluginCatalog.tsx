import { PluginList } from "@entities/Plugin"
import { Flex, Typography } from "antd"
import { DEMO_PLUGINS } from "../../constants/demoPlugins.constant"
import styles from "./PluginCatalog.module.scss"

export function PluginCatalog() {
	return (
		<Flex
			component="section"
			vertical
			gap="var(--gap-s)"
			className={styles.section}
		>
			<Typography.Title
				className={styles.title}
				level={2}
			>
				Каталог плагинов
			</Typography.Title>

			<div className={styles.listContainer}>
				<PluginList plugins={DEMO_PLUGINS} />
			</div>
		</Flex>
	)
}
