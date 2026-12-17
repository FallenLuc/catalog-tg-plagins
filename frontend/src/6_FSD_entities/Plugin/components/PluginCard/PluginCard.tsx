import { ShoppingCartOutlined } from "@ant-design/icons"
import { routes } from "@config/router"
import { TELEGRAM_LINK } from "@constants/links.constant"
import { Button, Flex } from "antd"
import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import type { PluginType } from "../../types/plugin"
import { PluginImageSlider } from "../PluginImageSlider/PluginImageSlider"
import styles from "./PluginCard.module.scss"

type PluginCardProps = {
	plugin: PluginType
	actions?: ReactNode
}

export function PluginCard({ plugin, actions }: PluginCardProps) {
	return (
		<Flex
			component="article"
			vertical
			className={styles.card}
		>
			{actions && <div className={styles.actions}>{actions}</div>}

			<PluginImageSlider
				images={plugin.images}
				name={plugin.name}
			/>

			<Flex
				vertical
				gap="var(--gap-xs)"
				className={styles.body}
			>
				<h3 className={styles.title}>
					<Link
						className={styles.link}
						to={routes.plugin.to(plugin.id)}
					>
						<span className={styles.name}>{plugin.name}</span>
					</Link>
				</h3>

				<p className={styles.description}>{plugin.description}</p>

				{plugin.price && <p className={styles.price}>{plugin.price}</p>}
			</Flex>

			<Flex
				component="footer"
				align="center"
				justify="flex-end"
				gap="var(--gap-xs)"
				className={styles.footer}
			>
				{plugin.external_url && (
					<a
						className={styles.external}
						href={plugin.external_url}
						rel="noreferrer"
						target="_blank"
					>
						Сайт плагина
					</a>
				)}

				<Button
					href={TELEGRAM_LINK}
					icon={<ShoppingCartOutlined />}
					target="_blank"
					type="primary"
				>
					Купить
				</Button>
			</Flex>
		</Flex>
	)
}
