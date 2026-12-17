import { LinkOutlined, ShoppingCartOutlined } from "@ant-design/icons"
import { TELEGRAM_LINK } from "@constants/links.constant"
import { Button, Flex } from "antd"
import type { ReactNode } from "react"
import type { PluginType } from "../../types/plugin"
import { PluginImageSlider } from "../PluginImageSlider/PluginImageSlider"
import styles from "./PluginCardDetails.module.scss"

type PluginCardDetailsProps = {
	plugin: PluginType
	actions?: ReactNode
}

export function PluginCardDetails({ plugin, actions }: PluginCardDetailsProps) {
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
