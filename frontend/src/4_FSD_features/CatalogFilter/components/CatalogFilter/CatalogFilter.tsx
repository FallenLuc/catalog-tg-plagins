import { SearchOutlined } from "@ant-design/icons"
import { TagSelect, useTags } from "@entities/Tag"
import { Flex, Input } from "antd"
import { useCatalogFilterActions } from "../../model/slice/catalogFilterSlice/catalogFilter.slice"
import {
	useCatalogPluginSearchSelect,
	useCatalogPluginSelectedTagsSelect
} from "../../model/selectors/catalogFilterSelectors/catalogFilter.selectors"
import styles from "./CatalogFilter.module.scss"

export function CatalogFilter() {
	const search = useCatalogPluginSearchSelect()
	const selectedTags = useCatalogPluginSelectedTagsSelect()
	const { setSearch, setTags } = useCatalogFilterActions()
	const { data: tags, isPending: isTagsPending } = useTags()

	return (
		<Flex
			gap="var(--gap-s)"
			wrap
			className={styles.filter}
		>
			<Input
				allowClear
				className={styles.search}
				placeholder="Поиск плагинов"
				prefix={<SearchOutlined />}
				value={search}
				onChange={event => setSearch(event.target.value)}
			/>

			<TagSelect
				className={styles.tags}
				loading={isTagsPending}
				tags={tags ?? []}
				value={selectedTags}
				onChange={setTags}
			/>
		</Flex>
	)
}
