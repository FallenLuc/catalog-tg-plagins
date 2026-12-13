import type { RequestPath } from "../constants/requestPath.constant"
import { apiAxiosClient } from "../instances/axios.api"

export type RequestOptions = {
	signal?: AbortSignal
}

type ReadRequest = {
	method: "GET" | "DELETE"
	bodyType?: never
	body?: never
}

type WriteRequest =
	| {
			method: "POST" | "PUT" | "PATCH"
			bodyType: "json"
			body: object
	  }
	| {
			method: "POST" | "PUT" | "PATCH"
			bodyType: "multipart"
			body: { payload: object; files?: readonly File[] }
	  }
	| {
			method: "POST" | "PUT" | "PATCH"
			bodyType?: never
			body?: never
	  }

type RequestConfig = (ReadRequest | WriteRequest) &
	RequestOptions & {
		path: RequestPath
		params?: Record<string, string | number | boolean | undefined>
	}

export async function requestAxios<TResult>(config: RequestConfig): Promise<TResult> {
	let data: object | undefined

	if (config.bodyType === "json") {
		data = config.body
	}

	if (config.bodyType === "multipart") {
		const form = new FormData()
		form.set("payload", JSON.stringify(config.body.payload))

		for (const file of config.body.files ?? []) {
			form.append("files", file)
		}

		data = form
	}

	const response = await apiAxiosClient.request<TResult>({
		method: config.method,
		url: config.path,
		params: config.params,
		signal: config.signal,
		data,
		headers: config.bodyType === "json" ? { "Content-Type": "application/json" } : undefined
	})

	return response.data
}
