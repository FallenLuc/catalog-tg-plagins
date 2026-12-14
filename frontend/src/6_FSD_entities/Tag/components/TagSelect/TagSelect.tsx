import { Select, Tooltip } from "antd"
import type { TagType } from "../../types/tag"

const MAX_VISIBLE_TAGS = 3

type TagSelectProps = {
	tags: TagType[]
	value: string[]
	onChange: (ids: string[]) => void
	loading?: boolean
	placeholder?: string
	className?: string
}

export function TagSelect({
	tags,
	value,
	onChange,
	loading,
	placeholder = "Фильтр по тегам",
	className
}: TagSelectProps) {
	const options = tags.map(tag => ({
		value: tag.id,
		label: tag.text
	}))

	return (
		<Select
			allowClear
			className={className}
			loading={loading}
			maxTagCount={MAX_VISIBLE_TAGS}
			maxTagPlaceholder={omitted => (
				<Tooltip
					title={omitted.map(item => String(item.label ?? item.value ?? "")).join(", ")}
				>
					<span>+{omitted.length}</span>
				</Tooltip>
			)}
			mode="multiple"
			options={options}
			placeholder={placeholder}
			value={value}
			onChange={onChange}
		/>
	)
}
