import { Pagination } from "antd"
import { useCatalogFilterActions } from "../../model/slice/catalogFilterSlice/catalogFilter.slice"
import { useCatalogPluginPageSelect } from "../../model/selectors/catalogFilterSelectors/catalogFilter.selectors"
import styles from "./CatalogPagination.module.scss"

type CatalogPaginationProps = {
	total: number
	pageSize: number
}

export function CatalogPagination({ total, pageSize }: CatalogPaginationProps) {
	const page = useCatalogPluginPageSelect()
	const { setPage } = useCatalogFilterActions()

	return (
		<Pagination
			className={styles.pagination}
			current={page}
			hideOnSinglePage
			pageSize={pageSize}
			showSizeChanger={false}
			total={total}
			onChange={setPage}
		/>
	)
}
