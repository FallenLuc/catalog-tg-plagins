import { lazy } from "react"

const ForbiddenPageLazy = lazy(() => import("./Forbidden.page"))

export { ForbiddenPageLazy as ForbiddenPage }
