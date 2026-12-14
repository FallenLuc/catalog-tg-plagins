import { useDebounce } from "@hooks/useDebounce.hook"
import { useCallback, useEffect, useState } from "react"
import type { CatalogFilterType } from "../../types/catalogFilter"
import { useCatalogFilter } from "../selectors/catalogFilter.selectors"

export function useDebouncedCatalogFilter(delay = 400): CatalogFilterType {
	const filter = useCatalogFilter()
	const [debounced, setDebounced] = useState<CatalogFilterType>(filter)

	const setDebouncedFilter = useCallback((next: CatalogFilterType) => setDebounced(next), [])

	const debounce = useDebounce(setDebouncedFilter, delay)

	useEffect(() => {
		debounce(filter)
	}, [filter, debounce])

	return debounced
}
