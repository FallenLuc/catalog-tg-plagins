import { PictureOutlined } from "@ant-design/icons"
import { Carousel, Flex } from "antd"
import type { PluginImage } from "../../types/pluginImage"
import styles from "./PluginImageSlider.module.scss"

type PluginImageSliderProps = {
	images: PluginImage[]
	name: string
}

export function PluginImageSlider({ images, name }: PluginImageSliderProps) {
	if (images.length === 0) {
		return (
			<Flex
				align="center"
				justify="center"
				className={styles.placeholder}
			>
				<PictureOutlined aria-hidden />
			</Flex>
		)
	}

	return (
		<Carousel
			className={styles.slider}
			dots={images.length > 1}
			draggable
		>
			{images.map(image => (
				<div
					key={image.id}
					className={styles.slide}
				>
					<img
						alt={name}
						className={styles.image}
						loading="lazy"
						src={image.url}
					/>
				</div>
			))}
		</Carousel>
	)
}
