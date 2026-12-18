import { ROLES } from "@entities/Session"
import type { SessionType } from "@entities/Session"

/**
 * Фабрика сессии для тестов и сторибука.
 * По умолчанию возвращает гостя; роль можно переопределить.
 */
export function makeSession(role: SessionType["role"] = ROLES.Guest): SessionType {
	return { role }
}
