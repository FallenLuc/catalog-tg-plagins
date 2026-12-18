import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import type { SessionType } from "../../types/session"

export function getSession(): Promise<SessionType> {
	return requestAxios<SessionType>({
		method: "GET",
		path: REQUEST_PATHS.auth.session
	})
}
