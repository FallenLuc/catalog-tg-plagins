import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"

export function getTagCrudErrorMessage(error: unknown): string {
	if (error instanceof ApiError) {
		if (error.code === API_ERROR_CODES.tagTextConflict) {
			return "Тег с таким названием уже существует"
		}

		if (error.code === API_ERROR_CODES.tagNotFound) {
			return "Тег не найден"
		}

		if (error.networkCode) {
			return "Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		}

		return error.message
	}

	return "Не удалось выполнить действие с тегом. Попробуйте ещё раз"
}
