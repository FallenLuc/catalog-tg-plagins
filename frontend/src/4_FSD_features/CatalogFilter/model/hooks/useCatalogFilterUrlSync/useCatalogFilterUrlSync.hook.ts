import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import type { CatalogFilterType } from "../../../types/catalogFilter"
import { buildCatalogFilterSearch } from "../../helpers/catalogFilterUrl/catalogFilterUrl.helper"

export function useCatalogFilterUrlSync(filter: CatalogFilterType) {
	const navigate = useNavigate()

	useEffect(() => {
		navigate({ search: buildCatalogFilterSearch(filter) }, { replace: true })
	}, [filter, navigate])
}
