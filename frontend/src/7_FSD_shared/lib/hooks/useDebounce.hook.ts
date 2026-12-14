import { useCallback, useRef } from "react"

export function useDebounce(callback: (...args: any[]) => void, delay = 400) {
	const timerRef = useRef<NodeJS.Timeout>(undefined)

	return useCallback(
		(...args: any[]) => {
			if (timerRef.current) {
				clearTimeout(timerRef.current)
			}

			timerRef.current = setTimeout(() => {
				callback(...args)
			}, delay)
		},
		[callback, delay]
	)
}
