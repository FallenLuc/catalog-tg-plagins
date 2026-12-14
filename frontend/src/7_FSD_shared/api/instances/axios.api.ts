import axios from "axios"

import { API_BASE_URL } from "../constants/requestPath.constant"

function getErrorMessage(error: unknown): string {
	if (axios.isAxiosError<{ error?: { message?: string } }>(error)) {
		return error.response?.data?.error?.message ?? error.message
	}

	if (error instanceof Error) {
		return error.message
	}

	return "Ошибка запроса"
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
	error => Promise.reject(new Error(getErrorMessage(error)))
)
