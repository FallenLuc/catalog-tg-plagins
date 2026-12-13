import axios from "axios"

import { API_BASE_URL } from "../constants/requestPath.constant"

export const apiAxiosClient = axios.create({
	baseURL: API_BASE_URL,
	timeout: 10_000,
	headers: {
		Accept: "application/json"
	}
})
