import { Layout, Typography } from "antd"

const { Footer: AntFooter } = Layout

export function Footer() {
	const year = new Date().getFullYear()

	return (
		<AntFooter>
			<Typography.Text type="secondary">
				© {year} Каталог плагинов. Все права защищены.
			</Typography.Text>
		</AntFooter>
	)
}
