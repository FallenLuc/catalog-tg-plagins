import { LoginOutlined } from "@ant-design/icons"
import { routes } from "@config/router"
import { Button, Flex, Layout, Typography } from "antd"
import { Link } from "react-router-dom"
import styles from "./Header.module.scss"

const { Header: AntHeader } = Layout

export function Header() {
	// TODO: добавить обработчик кнопки «Войти» (переход на /login)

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

				<Button
					type="primary"
					icon={<LoginOutlined />}
				>
					Войти
				</Button>
			</Flex>
		</AntHeader>
	)
}
