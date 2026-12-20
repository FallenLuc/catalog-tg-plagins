import { PlusOutlined } from "@ant-design/icons"
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core"
import type { DragEndEvent } from "@dnd-kit/core"
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Image, message, Typography, Upload } from "antd"
import type { UploadFile, UploadProps } from "antd"
import { useState } from "react"
import type { CSSProperties, ReactElement } from "react"
import {
	MAX_IMAGES_PER_PLUGIN,
	getImageFileError
} from "../../../model/helpers/imageFile/imageFile.helper"
import styles from "./ImagesEditor.module.scss"

const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp"

type SortableImageProps = {
	originNode: ReactElement
	file: UploadFile
}

function SortableImage({ originNode, file }: SortableImageProps) {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
		id: file.uid
	})

	const style: CSSProperties = {
		transform: CSS.Translate.toString(transform),
		transition,
		cursor: "move"
	}

	return (
		<div
			ref={setNodeRef}
			className={isDragging ? styles.dragging : undefined}
			style={style}
			{...attributes}
			{...listeners}
		>
			{originNode}
		</div>
	)
}

type ImagesEditorProps = {
	value: UploadFile[]
	onChange: (files: UploadFile[]) => void
	error?: string
}

function ImagesEditor({ value, onChange, error }: ImagesEditorProps) {
	const [preview, setPreview] = useState<{ open: boolean; src?: string }>({ open: false })

	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: { distance: 10 }
		})
	)

	const handleDragEnd = ({ active, over }: DragEndEvent) => {
		if (!over || active.id === over.id) {
			return
		}

		const activeIndex = value.findIndex(file => file.uid === active.id)
		const overIndex = value.findIndex(file => file.uid === over.id)

		onChange(arrayMove(value, activeIndex, overIndex))
	}

	const handleChange: UploadProps["onChange"] = ({ fileList }) => {
		onChange(fileList)
	}

	const handleBeforeUpload: UploadProps["beforeUpload"] = file => {
		const fileError = getImageFileError(file)
		if (fileError) {
			message.error(fileError)
			return Upload.LIST_IGNORE
		}

		return false
	}

	const handlePreview: UploadProps["onPreview"] = file => {
		setPreview({ open: true, src: file.thumbUrl || file.url })
	}

	return (
		<div>
			<DndContext
				collisionDetection={closestCenter}
				sensors={sensors}
				onDragEnd={handleDragEnd}
			>
				<SortableContext
					items={value.map(file => file.uid)}
					strategy={rectSortingStrategy}
				>
					<Upload
						accept={IMAGE_ACCEPT}
						beforeUpload={handleBeforeUpload}
						fileList={value}
						listType="picture-card"
						maxCount={MAX_IMAGES_PER_PLUGIN}
						multiple
						itemRender={(originNode, file) => (
							<SortableImage
								file={file}
								originNode={originNode}
							/>
						)}
						onChange={handleChange}
						onPreview={handlePreview}
					>
						{value.length < MAX_IMAGES_PER_PLUGIN && <PlusOutlined />}
					</Upload>
				</SortableContext>
			</DndContext>

			{error && <Typography.Text type="danger">{error}</Typography.Text>}

			{preview.src && (
				<Image
					alt="Превью"
					src={preview.src}
					style={{ display: "none" }}
					preview={{
						visible: preview.open,
						src: preview.src,
						onVisibleChange: visible => setPreview({ open: visible, src: preview.src })
					}}
				/>
			)}
		</div>
	)
}

export default ImagesEditor
