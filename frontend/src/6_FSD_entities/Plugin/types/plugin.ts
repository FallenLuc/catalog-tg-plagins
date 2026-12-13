import type { PluginImage } from "./pluginImage"
import type { PluginTag } from "./pluginTag"

export type Plugin = {
	id: string
	name: string
	description: string
	external_url: string | null
	price: string | null
	tags: PluginTag[]
	images: PluginImage[]
}
