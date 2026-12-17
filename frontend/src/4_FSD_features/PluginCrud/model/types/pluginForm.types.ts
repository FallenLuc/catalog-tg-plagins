import type { UploadFile } from "antd"

export type PluginFormValues = {
	name: string
	description: string
	external_url: string
	price: string
	tag_ids: string[]
	images: UploadFile[]
}
