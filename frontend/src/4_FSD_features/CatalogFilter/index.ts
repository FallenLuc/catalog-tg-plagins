// types
export type { CatalogFilterType } from "./types/catalogFilter"
export type { CatalogFilterStateMap } from "./model/storeTypes/catalogFilterState.map"

// slice
export {
	catalogFilterReducer,
	useCatalogFilterActions
} from "./model/slice/catalogFilterSlice/catalogFilter.slice"

// selectors
export {
	useCatalogFilterSelect,
	useCatalogPluginSearchSelect,
	useCatalogPluginSelectedTagsSelect,
	useCatalogPluginPageSelect
} from "./model/selectors/catalogFilterSelectors/catalogFilter.selectors"

// hooks
export { useDebouncedCatalogFilter } from "./model/hooks/useDebouncedCatalogFilter/useDebouncedCatalogFilter.hook"
export { useCatalogFilterUrlSync } from "./model/hooks/useCatalogFilterUrlSync/useCatalogFilterUrlSync.hook"

// helpers
export {
	buildCatalogFilterSearch,
	parseCatalogFilterFromSearch
} from "./model/helpers/catalogFilterUrl/catalogFilterUrl.helper"

// components
export { CatalogFilter } from "./components/CatalogFilter/CatalogFilter"
export { CatalogPagination } from "./components/CatalogPagination/CatalogPagination"
