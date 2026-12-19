import { CenterDecorator } from "@decorators/storybook/Center.decorator"
import { withNoControls } from "@helpers/withNoControls/withNoControls.helper"
import { makeCatalogFilter } from "@features/CatalogFilter/mocks/catalogFilter.mock"
import { StoreProvider } from "@providers/StoreProvider"
import type { Meta, StoryObj } from "@storybook/react-webpack5"
import { CatalogPagination } from "./CatalogPagination"

type CatalogPaginationArgs = {
	page: number
	total: number
	pageSize: number
}

function CatalogPaginationDemo({ page, total, pageSize }: CatalogPaginationArgs) {
	return (
		<StoreProvider initialState={{ catalogFilter: makeCatalogFilter({ page }) }}>
			<CatalogPagination
				pageSize={pageSize}
				total={total}
			/>
		</StoreProvider>
	)
}

const meta: Meta<typeof CatalogPaginationDemo> = {
	title: "features/CatalogPagination",
	component: CatalogPaginationDemo,
	decorators: [CenterDecorator],
	argTypes: {
		page: { control: { type: "number", min: 1 } },
		total: { control: { type: "number", min: 0 } },
		pageSize: { control: { type: "number", min: 1 } }
	},
	args: {
		page: 1,
		total: 120,
		pageSize: 12
	}
}

export default meta

type Story = StoryObj<typeof CatalogPaginationDemo>

export const Interactive: Story = {}

export const MiddlePage: Story = withNoControls({
	args: { page: 5 }
})
