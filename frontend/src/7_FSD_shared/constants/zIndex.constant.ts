import type { CSSProperties } from "react"

export const Z_INDEX = {
	modal: "var(--z-modal)" as unknown as CSSProperties["zIndex"],
	modalOverlay: "var(--z-modal-overlay)" as unknown as CSSProperties["zIndex"]
} as const
