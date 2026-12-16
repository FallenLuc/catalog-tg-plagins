import { routes } from "@config/router"
import { AuthButton } from "@features/Auth"
import { Flex, Layout, Typography } from "antd"
import { Link } from "react-router-dom"
import styles from "./Header.module.scss"

const { Header: AntHeader } = Layout

export function Header() {
	return (
		<AntHeader>
			<Flex
				align="center"
				justify="space-between"
				className={styles.headerContent}
			>
				<Link to={routes.catalog.to()}>
					<Typography.Text
						strong
						className={styles.logo}
					>
						Каталог плагинов
					</Typography.Text>
				</Link>

				<AuthButton />
			</Flex>
		</AntHeader>
	)
}
