import type { CatalogFilterType } from "../../../types/catalogFilter"
import { CATALOG_FILTER_URL_PARAMS } from "../../constants/catalogFilterUrlParams.constant"

export function parseCatalogFilterFromSearch(search: string): CatalogFilterType {
	const params = new URLSearchParams(search)
	const searchValue = params.get(CATALOG_FILTER_URL_PARAMS.search) ?? ""
	const tagsValue = params.get(CATALOG_FILTER_URL_PARAMS.tags) ?? ""
	const tags = tagsValue ? tagsValue.split(",").filter(Boolean) : []
	const page = parsePositiveInt(params.get(CATALOG_FILTER_URL_PARAMS.page), 1)

	return {
		search: searchValue,
		tags,
		page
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

	if (filter.page > 1) {
		params.set(CATALOG_FILTER_URL_PARAMS.page, String(filter.page))
	}

	return params.toString()
}

function parsePositiveInt(value: string | null, fallback: number): number {
	const parsed = Number.parseInt(value ?? "", 10)
	return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}
