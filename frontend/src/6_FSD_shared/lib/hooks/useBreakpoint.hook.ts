import { BREAKPOINTS, type BreakpointName } from "@constants/breakpoints.constant"
import { useEffect, useState } from "react"

const BREAKPOINT_NAMES = Object.keys(BREAKPOINTS) as BreakpointName[]

function resolveBreakpoint(width: number): BreakpointName {
	let current: BreakpointName = BREAKPOINT_NAMES[0]

	for (const name of BREAKPOINT_NAMES) {
		if (width >= BREAKPOINTS[name]) current = name
	}

	return current
}

export function useBreakpoint(): BreakpointName {
	const [breakpoint, setBreakpoint] = useState<BreakpointName>(() =>
		resolveBreakpoint(window.innerWidth)
	)

	useEffect(() => {
		const queries = BREAKPOINT_NAMES.map(name =>
			window.matchMedia(`(min-width: ${BREAKPOINTS[name]}px)`)
		)

		const handleChange = () => setBreakpoint(resolveBreakpoint(window.innerWidth))

		queries.forEach(query => query.addEventListener("change", handleChange))

		return () => {
			queries.forEach(query => query.removeEventListener("change", handleChange))
		}
	}, [])

	return breakpoint
}
