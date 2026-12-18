import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"

const PLUGIN_FORM_FIELD_NAMES = [
	"name",
	"description",
	"external_url",
	"price",
	"tag_ids",
	"images"
] as const

export type PluginFormFieldName = (typeof PLUGIN_FORM_FIELD_NAMES)[number]

export type PluginFormFieldError = {
	field: PluginFormFieldName
	message: string
}

export function getPluginCrudErrorMessage(error: unknown): string {
	if (error instanceof ApiError) {
		if (error.code === API_ERROR_CODES.pluginNotFound) {
			return "Плагин не найден"
		}

		if (error.code === API_ERROR_CODES.fileTooLarge) {
			return "Файл не должен превышать 5 МиБ"
		}

		if (error.networkCode) {
			return "Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		}

		return error.message
	}

	return "Не удалось выполнить действие с плагином. Попробуйте ещё раз"
}

export function getPluginCrudFieldErrors(error: unknown): PluginFormFieldError[] {
	if (!(error instanceof ApiError)) {
		return []
	}

	const result: PluginFormFieldError[] = []

	for (const field of PLUGIN_FORM_FIELD_NAMES) {
		const message = error.fields[field]
		if (message) {
			result.push({ field, message })
		}
	}

	return result
}
