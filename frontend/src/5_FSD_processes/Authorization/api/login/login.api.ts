import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { SessionType } from "@entities/Session"
import type { LoginCredentials } from "../../types/loginCredentials"

export function loginRequest(credentials: LoginCredentials): Promise<SessionType> {
	return requestAxios<SessionType>({
		method: "POST",
		bodyType: "json",
		path: REQUEST_PATHS.auth.login,
		body: credentials
	})
}
