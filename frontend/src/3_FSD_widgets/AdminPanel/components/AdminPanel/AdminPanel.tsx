import { ROLES, useSessionQuery } from "@entities/Session"
import { ShowTags } from "@features/ShowTags"
import { CreateTagButton, DeleteTagButton, EditTagButton } from "@features/TagCrud"
import styles from "./AdminPanel.module.scss"

export function AdminPanel() {
	const { data: session } = useSessionQuery()

	if (session?.role !== ROLES.Admin) {
		return null
	}

	return (
		<section className={styles.panel}>
			<ShowTags
				createButton={<CreateTagButton />}
				renderItemActions={tag => [
					<EditTagButton
						key="edit"
						tag={tag}
					/>,
					<DeleteTagButton
						key="delete"
						tag={tag}
					/>
				]}
			/>
		</section>
	)
}
