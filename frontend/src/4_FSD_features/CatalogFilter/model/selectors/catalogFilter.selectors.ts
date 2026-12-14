import { buildCreateSelector } from "@helpers/buildCreateSelector/buildCreateSelector.helper"
import type { MainStateMap } from "@store/model/storeTypes/mainState.map"
import type { CatalogFilterStateMap } from "../storeTypes/catalogFilterState.map"

const selectCatalogFilterState = (state: MainStateMap): CatalogFilterStateMap => state.catalogFilter

export const [useSearch] = buildCreateSelector([selectCatalogFilterState], filter => filter.search)

export const [useSelectedTags] = buildCreateSelector(
	[selectCatalogFilterState],
	filter => filter.tags
)

export const [useCatalogFilter] = buildCreateSelector([selectCatalogFilterState], filter => filter)
