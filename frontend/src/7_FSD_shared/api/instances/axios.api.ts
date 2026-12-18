import axios from "axios"

import { API_BASE_URL } from "../constants/requestPath.constant"
import { ApiError } from "../errors/ApiError.error"

type ErrorBody = {
	error?: {
		code?: string
		message?: string
		fields?: Record<string, string>
	}
}

export function toApiError(error: unknown): ApiError {
	if (axios.isAxiosError<ErrorBody>(error)) {
		const body = error.response?.data?.error

		if (error.response) {
			return new ApiError(body?.message ?? error.message, {
				status: error.response.status,
				code: body?.code,
				fields: body?.fields
			})
		}

		return new ApiError(error.message, {
			networkCode: error.code
		})
	}

	if (error instanceof Error) {
		return new ApiError(error.message)
	}

	return new ApiError("Ошибка запроса")
}

export const apiAxiosClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 10_000,
	headers: {
		Accept: "application/json"
	},
	paramsSerializer: {
		indexes: null
	}
})

apiAxiosClient.interceptors.response.use(
	response => response,
	error => Promise.reject(toApiError(error))
)
