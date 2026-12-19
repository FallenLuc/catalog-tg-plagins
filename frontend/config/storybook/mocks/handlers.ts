import type { RoleType } from "@entities/Session"
import type { TagDtoType } from "@entities/Tag"
import { API_BASE_URL, REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { delay, http, HttpResponse } from "msw"

/**
 * Полный путь запроса, как его видит axios: `baseURL` + путь из `REQUEST_PATHS`.
 * `apiAxiosClient` задаёт `baseURL: API_BASE_URL`, поэтому в браузере реальный
 * URL — `/api/auth/session`, `/api/tags` и т.д. MSW матчит именно по этому URL.
 */
const SESSION_PATH = `${API_BASE_URL}${REQUEST_PATHS.auth.session}`
const TAGS_PATH = `${API_BASE_URL}${REQUEST_PATHS.tags.list}`

export function mockSession(role: RoleType) {
	return http.get(SESSION_PATH, () => HttpResponse.json({ role }))
}

/** Сессия «грузится»: запрос висит, показывая pending-состояние. */
export function mockSessionPending() {
	return http.get(SESSION_PATH, () => delay("infinite"))
}

/** Сессия «не загрузилась»: сервер отвечает ошибкой. */
export function mockSessionError() {
	return http.get(SESSION_PATH, () => new HttpResponse(null, { status: 500 }))
}

export function mockTags(tags: TagDtoType[]) {
	return http.get(TAGS_PATH, () => HttpResponse.json(tags))
}
