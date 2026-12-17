import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { createPlugin, deletePlugin, type PluginWriteDtoType, updatePlugin } from "@entities/Plugin"
import { useMutation, useQueryClient } from "@tanstack/react-query"

export function usePluginCrud() {
	const queryClient = useQueryClient()

	const invalidatePlugins = async () => {
		await queryClient.invalidateQueries({ queryKey: QUERY_KEYS.plugins.all })
	}

	const createPluginMutation = useMutation({
		mutationFn: ({ body, files }: { body: PluginWriteDtoType; files: readonly File[] }) =>
			createPlugin(body, files),
		onSuccess: invalidatePlugins
	})

	const updatePluginMutation = useMutation({
		mutationFn: ({
			id,
			body,
			files
		}: {
			id: string
			body: PluginWriteDtoType
			files: readonly File[]
		}) => updatePlugin(id, body, files),
		onSuccess: invalidatePlugins
	})

	const deletePluginMutation = useMutation({
		mutationFn: deletePlugin,
		onSuccess: invalidatePlugins
	})

	return {
		createPlugin: createPluginMutation.mutateAsync,
		isCreatePending: createPluginMutation.isPending,
		updatePlugin: updatePluginMutation.mutateAsync,
		isUpdatePending: updatePluginMutation.isPending,
		deletePlugin: deletePluginMutation.mutateAsync,
		isDeletePending: deletePluginMutation.isPending
	}
}
