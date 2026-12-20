import type { ReactNode } from "react"

type VListProps<T> = {
	data: T[]
	children: (item: T) => ReactNode
	className?: string
}

/**
 * Заглушка для `virtua`. Виртуализация опирается на реальные размеры DOM,
 * которых нет в jsdom, поэтому в тестах `VList` просто отрисовывает все строки.
 */
export function VList<T>({ data, children }: VListProps<T>) {
	return <div>{data.map(item => children(item))}</div>
}
