import type { CatalogFilterType } from "../types/catalogFilter"

export function makeCatalogFilter(overrides: Partial<CatalogFilterType> = {}): CatalogFilterType {
	return { search: "", tags: [], page: 1, ...overrides }
}
