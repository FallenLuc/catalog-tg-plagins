import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { ROLES, type SessionType, useSessionQuery } from "@entities/Session"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { loginRequest } from "../../../api/login/login.api"
import { logoutRequest } from "../../../api/logout/logout.api"

export function useAuthorization() {
	const queryClient = useQueryClient()
	const sessionQuery = useSessionQuery()

	const loginMutation = useMutation({
		mutationFn: loginRequest,
		onSuccess: async session => {
			await queryClient.cancelQueries({ queryKey: QUERY_KEYS.session.all })
			queryClient.setQueryData(QUERY_KEYS.session.all, session)
		}
	})

	const logoutMutation = useMutation({
		mutationFn: logoutRequest,
		onSuccess: async () => {
			await queryClient.cancelQueries({ queryKey: QUERY_KEYS.session.all })
			queryClient.setQueryData<SessionType>(QUERY_KEYS.session.all, { role: ROLES.Guest })
		}
	})

	const role = sessionQuery.data?.role

	return {
		role,
		isAdmin: role === ROLES.Admin,
		isAuthenticated: role === ROLES.Admin,
		isSessionPending: sessionQuery.isPending,
		isSessionError: sessionQuery.isError,
		refetchSession: sessionQuery.refetch,
		login: loginMutation.mutateAsync,
		logout: logoutMutation.mutateAsync,
		isLoginPending: loginMutation.isPending,
		isLogoutPending: logoutMutation.isPending
	}
}
