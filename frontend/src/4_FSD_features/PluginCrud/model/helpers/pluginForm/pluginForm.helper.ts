import type { PluginDtoType, PluginWriteDtoType } from "@entities/Plugin"
import type { UploadFile } from "antd"
import type { PluginFormValues } from "../../types/pluginForm.types"

export const EMPTY_PLUGIN_FORM_VALUES: PluginFormValues = {
	name: "",
	description: "",
	external_url: "",
	price: "",
	tag_ids: [],
	images: []
}

export function mapPluginToFormValues(dto: PluginDtoType): PluginFormValues {
	return {
		name: dto.name,
		description: dto.description,
		external_url: dto.external_url ?? "",
		price: dto.price,
		tag_ids: dto.tags.map(tag => String(tag.id)),
		images: dto.images.map<UploadFile>(image => ({
			uid: String(image.id),
			name: `image-${image.id}`,
			status: "done",
			url: image.url
		}))
	}
}

export function buildPluginWritePayload(values: PluginFormValues): {
	payload: PluginWriteDtoType
	files: File[]
} {
	const files: File[] = []

	const images = values.images.map(file => {
		if (file.originFileObj) {
			const fileIndex = files.length
			files.push(file.originFileObj)

			return { file_index: fileIndex }
		}

		return { id: Number(file.uid) }
	})

	return {
		payload: {
			name: values.name.trim(),
			description: values.description,
			external_url: values.external_url.trim() || null,
			price: values.price.trim(),
			tag_ids: values.tag_ids.map(Number),
			images
		},
		files
	}
}
