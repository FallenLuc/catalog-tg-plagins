import { useTags, type TagType } from "@entities/Tag"
import { Alert, Empty, Flex, List, Spin, Typography } from "antd"
import type { ReactNode } from "react"
import styles from "./TagsList.module.scss"

type TagsListProps = {
	createButton: ReactNode
	renderItemActions: (tag: TagType) => ReactNode[]
}

function TagsList({ createButton, renderItemActions }: TagsListProps) {
	const { data: tags, isPending, isError } = useTags()

	return (
		<Flex
			gap="var(--gap-s)"
			vertical
		>
			{createButton}

			<div className={styles.list}>
				{isPending ?
					<Flex
						align="center"
						justify="center"
						style={{ padding: "var(--gap-l)" }}
					>
						<Spin />
					</Flex>
				: isError ?
					<Alert
						showIcon
						title="Не удалось загрузить теги"
						type="error"
					/>
				: tags && tags.length === 0 ?
					<Empty description="Тегов пока нет" />
				:	<List
						dataSource={tags}
						renderItem={tag => (
							<List.Item actions={renderItemActions(tag)}>
								<Typography.Text>{tag.text}</Typography.Text>
							</List.Item>
						)}
					/>
				}
			</div>
		</Flex>
	)
}

export default TagsList
