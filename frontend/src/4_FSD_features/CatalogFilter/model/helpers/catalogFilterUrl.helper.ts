import type { CatalogFilterType } from "../../types/catalogFilter"
import { CATALOG_FILTER_URL_PARAMS } from "../constants/catalogFilterUrlParams.constant"

export function parseCatalogFilterFromSearch(search: string): CatalogFilterType {
	const params = new URLSearchParams(search)
	const searchValue = params.get(CATALOG_FILTER_URL_PARAMS.search) ?? ""
	const tagsValue = params.get(CATALOG_FILTER_URL_PARAMS.tags) ?? ""
	const tags = tagsValue ? tagsValue.split(",").filter(Boolean) : []

	return {
		search: searchValue,
		tags
	}
}

export function buildCatalogFilterSearch(filter: CatalogFilterType): string {
	const params = new URLSearchParams()

	if (filter.search) {
		params.set(CATALOG_FILTER_URL_PARAMS.search, filter.search)
	}

	if (filter.tags.length > 0) {
		params.set(CATALOG_FILTER_URL_PARAMS.tags, filter.tags.join(","))
	}

	return params.toString()
}
