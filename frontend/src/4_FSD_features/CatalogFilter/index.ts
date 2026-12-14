// types
export type { CatalogFilterType } from "./types/catalogFilter"
export type { CatalogFilterStateMap } from "./model/storeTypes/catalogFilterState.map"

// slice
export { catalogFilterReducer, useCatalogFilterActions } from "./model/slice/catalogFilter.slice"

// selectors
export {
	useCatalogFilterSelect,
	useCatalogPluginSearchSelect,
	useCatalogPluginSelectedTagsSelect,
	useCatalogPluginPageSelect
} from "./model/selectors/catalogFilter.selectors"

// hooks
export { useDebouncedCatalogFilter } from "./model/hooks/useDebouncedCatalogFilter.hook"
export { useCatalogFilterUrlSync } from "./model/hooks/useCatalogFilterUrlSync.hook"

// helpers
export {
	buildCatalogFilterSearch,
	parseCatalogFilterFromSearch
} from "./model/helpers/catalogFilterUrl.helper"

// components
export { CatalogFilter } from "./components/CatalogFilter/CatalogFilter"
export { CatalogPagination } from "./components/CatalogPagination/CatalogPagination"
