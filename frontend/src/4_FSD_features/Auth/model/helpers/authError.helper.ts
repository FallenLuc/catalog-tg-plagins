import { API_ERROR_CODES, ApiError } from "@api/errors/ApiError.error"

export function getLoginErrorMessage(error: unknown): string {
	if (error instanceof ApiError) {
		if (error.code === API_ERROR_CODES.invalidCredentials) {
			return "Неверный логин или пароль"
		}

		if (error.code === API_ERROR_CODES.originForbidden) {
			return "Не удалось выполнить запрос: сервер отклонил источник запроса"
		}

		if (error.networkCode) {
			return "Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз"
		}

		return error.message
	}

	return "Не удалось войти. Попробуйте ещё раз"
}

export function getLogoutErrorMessage(error: unknown): string {
	if (error instanceof ApiError) {
		if (error.code === API_ERROR_CODES.originForbidden) {
			return "Не удалось выполнить выход: сервер отклонил источник запроса"
		}

		if (error.networkCode) {
			return "Не удалось выйти: нет соединения с сервером"
		}

		return error.message
	}

	return "Не удалось выйти. Попробуйте ещё раз"
}
