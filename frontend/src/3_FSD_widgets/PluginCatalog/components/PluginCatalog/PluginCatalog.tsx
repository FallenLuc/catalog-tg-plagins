import { PluginList, usePlugins } from "@entities/Plugin"
import { Loader } from "@ui/Loader"
import { Alert, Flex, Typography } from "antd"
import styles from "./PluginCatalog.module.scss"

export function PluginCatalog() {
	const { data: plugins, isPending, isError, error } = usePlugins()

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
				{isPending ?
					<Loader />
				: isError ?
					<Alert
						title={"Не удалось загрузить каталог"}
						description={error?.message}
						showIcon
						type="error"
					/>
				:	<PluginList plugins={plugins ?? []} />}
			</div>
		</Flex>
	)
}
