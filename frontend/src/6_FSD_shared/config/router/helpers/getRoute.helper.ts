export function staticRoute<const Path extends string>(path: Path) {
	return {
		path,
		to: () => path
	} as const
}

export function dynamicRoute<const Path extends string, Args extends unknown[]>(
	path: Path,
	createBuilder: (pattern: Path) => (...args: Args) => string
) {
	return {
		path,
		to: createBuilder(path)
	} as const
}
