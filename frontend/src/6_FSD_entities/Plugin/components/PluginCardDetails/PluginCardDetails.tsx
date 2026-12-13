import { LinkOutlined, ShoppingCartOutlined } from "@ant-design/icons"
import { TELEGRAM_LINK } from "@constants/links.constant"
import { Button, Empty, Flex } from "antd"
import { DEMO_PLUGINS } from "../../model/constants/demoPlugins.constant"
import { PluginImageSlider } from "../PluginImageSlider/PluginImageSlider"
import styles from "./PluginCardDetails.module.scss"

type PluginCardDetailsProps = {
	id: string
}

export function PluginCardDetails({ id }: PluginCardDetailsProps) {
	const plugin = DEMO_PLUGINS.find(item => item.id === id)

	if (!plugin) {
		return <Empty description="Плагин не найден" />
	}

	return (
		<Flex
			component="article"
			vertical
			className={styles.card}
		>
			<PluginImageSlider
				images={plugin.images}
				name={plugin.name}
			/>

			<Flex
				vertical
				gap="var(--gap-s)"
				className={styles.body}
			>
				<h1 className={styles.title}>{plugin.name}</h1>

				{plugin.price && <p className={styles.price}>{plugin.price}</p>}

				<Flex
					align="center"
					gap="var(--gap-s)"
				>
					{plugin.external_url && (
						<Button
							href={plugin.external_url}
							icon={<LinkOutlined />}
							rel="noreferrer"
							size="large"
							target="_blank"
							type="link"
						>
							Сайт плагина
						</Button>
					)}

					<Button
						href={TELEGRAM_LINK}
						icon={<ShoppingCartOutlined />}
						size="large"
						target="_blank"
						type="primary"
					>
						Купить
					</Button>
				</Flex>

				<p className={styles.description}>{plugin.description}</p>
			</Flex>
		</Flex>
	)
}
