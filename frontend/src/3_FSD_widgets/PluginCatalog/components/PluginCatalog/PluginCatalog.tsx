import { PluginList, usePlugins } from "@entities/Plugin"
import {
	CatalogFilter,
	CatalogPagination,
	useDebouncedCatalogFilter,
	useCatalogFilterUrlSync
} from "@features/CatalogFilter"
import { PluginCardActions } from "@features/PluginCrud"
import { Loader } from "@ui/Loader"
import { Alert, Flex, Typography } from "antd"
import styles from "./PluginCatalog.module.scss"

export function PluginCatalog() {
	const debouncedFilter = useDebouncedCatalogFilter()
	useCatalogFilterUrlSync(debouncedFilter)

	const { data: plugins, isPending, isError, error } = usePlugins(debouncedFilter)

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

			<CatalogFilter />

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
				:	<PluginList
						plugins={plugins?.items ?? []}
						renderActions={plugin => <PluginCardActions plugin={plugin} />}
					/>
				}
			</div>

			<CatalogPagination
				pageSize={plugins?.pageSize ?? 0}
				total={plugins?.total ?? 0}
			/>
		</Flex>
	)
}
