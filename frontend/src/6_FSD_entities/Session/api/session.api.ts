import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { SessionType } from "../types/session"

/**
 * Текущая роль из `GET /api/auth/session`. Без действующей сессии сервер
 * возвращает `200 {"role":"guest"}`, поэтому guest — это штатный ответ,
 * а не ошибка.
 */
export function getSession(): Promise<SessionType> {
	return requestAxios<SessionType>({
		method: "GET",
		path: REQUEST_PATHS.auth.session
	})
}
