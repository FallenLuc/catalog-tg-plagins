import { QUERY_KEYS } from "@api/constants/queryKeys.constant"
import { createTag, deleteTag, updateTag, type TagWriteDtoType } from "@entities/Tag"
import { useMutation, useQueryClient } from "@tanstack/react-query"

/**
 * Мутации CRUD тегов. После любого изменения инвалидируются справочник тегов
 * и каталог/карточки плагинов, потому что они показывают текст тега.
 */
export function useTagCrud() {
	const queryClient = useQueryClient()

	const invalidateTagRelated = async () => {
		await Promise.all([
			queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tags.all }),
			queryClient.invalidateQueries({ queryKey: QUERY_KEYS.plugins.all })
		])
	}

	const createTagMutation = useMutation({
		mutationFn: createTag,
		onSuccess: invalidateTagRelated
	})

	const updateTagMutation = useMutation({
		mutationFn: ({ id, body }: { id: string; body: TagWriteDtoType }) => updateTag(id, body),
		onSuccess: invalidateTagRelated
	})

	const deleteTagMutation = useMutation({
		mutationFn: deleteTag,
		onSuccess: invalidateTagRelated
	})

	return {
		createTag: createTagMutation.mutateAsync,
		isCreatePending: createTagMutation.isPending,
		updateTag: updateTagMutation.mutateAsync,
		isUpdatePending: updateTagMutation.isPending,
		deleteTag: deleteTagMutation.mutateAsync,
		isDeletePending: deleteTagMutation.isPending
	}
}
