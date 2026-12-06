import { Flex, Spin, Typography } from "antd"
import styles from "./Loader.module.scss"

export function Loader() {
	return (
		<Flex
			align="center"
			className={styles.loader}
			gap="small"
			justify="center"
			role="status"
			vertical
		>
			<Spin size="large" />
			<Typography.Text type="secondary">Загружаем…</Typography.Text>
		</Flex>
	)
}
