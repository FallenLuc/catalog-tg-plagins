import { buildCreateSelector } from "@helpers/buildCreateSelector/buildCreateSelector.helper"
import { buildSelector } from "@helpers/buildSelector/buildSelector.helper"
import type { MainStateMap } from "@store/model/storeTypes/mainState.map"
import type { CatalogFilterStateMap } from "../../storeTypes/catalogFilterState.map"

const selectCatalogFilterState = (state: MainStateMap): CatalogFilterStateMap => state.catalogFilter

export const [useCatalogPluginSearchSelect] = buildCreateSelector(
	[selectCatalogFilterState],
	filter => filter.search
)

export const [useCatalogPluginSelectedTagsSelect] = buildCreateSelector(
	[selectCatalogFilterState],
	filter => filter.tags
)

export const [useCatalogPluginPageSelect] = buildCreateSelector(
	[selectCatalogFilterState],
	filter => filter.page
)

export const [useCatalogFilterSelect] = buildSelector(selectCatalogFilterState)
