import { type BreakpointName } from "@constants/breakpoints.constant"
import { useBreakpoint } from "@hooks/useBreakpoint.hook"
import { Empty } from "antd"
import classNames from "classnames"
import type { ReactNode } from "react"
import { VList } from "virtua"
import { chunk } from "../../model/helpers/chunk/chunk.helper"
import type { PluginType } from "../../types/plugin"
import { PluginCard } from "../PluginCard/PluginCard"
import styles from "./PluginList.module.scss"

const COLUMNS_BY_BREAKPOINT: Record<BreakpointName, number> = {
	xs: 1,
	sm: 2,
	md: 3,
	lg: 4,
	xl: 4,
	xxl: 5
}

const COLUMN_CLASSES: Record<number, string> = {
	2: styles.row2,
	3: styles.row3,
	4: styles.row4,
	5: styles.row5
}

type PluginListProps = {
	plugins: PluginType[]
	renderActions?: (plugin: PluginType) => ReactNode
}

export function PluginList({ plugins, renderActions }: PluginListProps) {
	const breakpoint = useBreakpoint()
	const columns = COLUMNS_BY_BREAKPOINT[breakpoint]

	if (plugins.length === 0) {
		return <Empty description="Плагины не найдены" />
	}

	const rows = chunk(plugins, columns)
	const rowClassName = classNames(styles.row, COLUMN_CLASSES[columns])

	return (
		<VList
			className={styles.list}
			data={rows}
		>
			{row => (
				<div className={rowClassName}>
					{row.map(plugin => (
						<PluginCard
							key={plugin.id}
							plugin={plugin}
							actions={renderActions?.(plugin)}
						/>
					))}
				</div>
			)}
		</VList>
	)
}
