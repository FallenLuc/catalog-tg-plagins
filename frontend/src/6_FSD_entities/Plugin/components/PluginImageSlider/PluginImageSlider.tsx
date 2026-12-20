import { PictureOutlined } from "@ant-design/icons"
import { Carousel, Flex } from "antd"
import { useState } from "react"
import type { PluginImageType } from "../../types/plugin"
import styles from "./PluginImageSlider.module.scss"

type PluginImageSliderProps = {
	images: PluginImageType[]
	name: string
}

function SlideImage({ image, name }: { image: PluginImageType; name: string }) {
	const [isFailed, setIsFailed] = useState(false)

	if (isFailed) {
		return (
			<Flex
				align="center"
				justify="center"
				className={styles.fallback}
			>
				<PictureOutlined aria-hidden />
			</Flex>
		)
	}

	return (
		<img
			alt={name}
			className={styles.image}
			loading="lazy"
			src={image.url}
			onError={() => setIsFailed(true)}
		/>
	)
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
					<SlideImage
						image={image}
						name={name}
					/>
				</div>
			))}
		</Carousel>
	)
}
