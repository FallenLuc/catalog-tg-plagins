import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"

export function logoutRequest(): Promise<void> {
	return requestAxios<void>({
		method: "POST",
		path: REQUEST_PATHS.auth.logout
	})
}
