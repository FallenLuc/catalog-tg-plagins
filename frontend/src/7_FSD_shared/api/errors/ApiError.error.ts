export const API_ERROR_CODES = {
	invalidCredentials: "invalid_credentials",
	authRequired: "auth_required",
	originForbidden: "origin_forbidden",
	tagTextConflict: "tag_text_conflict",
	tagNotFound: "tag_not_found",
	pluginNotFound: "plugin_not_found",
	fileTooLarge: "file_too_large"
} as const

export type ApiErrorCode = string

export type ApiErrorDetails = {
	status?: number
	code?: ApiErrorCode
	networkCode?: string
	fields?: Record<string, string>
}

export class ApiError extends Error {
	readonly status?: number
	readonly code?: ApiErrorCode
	readonly networkCode?: string
	readonly fields: Record<string, string>

	constructor(message: string, details: ApiErrorDetails = {}) {
		super(message)
		Object.setPrototypeOf(this, ApiError.prototype)
		this.name = "ApiError"
		this.status = details.status
		this.code = details.code
		this.networkCode = details.networkCode
		this.fields = details.fields ?? {}
	}
}
