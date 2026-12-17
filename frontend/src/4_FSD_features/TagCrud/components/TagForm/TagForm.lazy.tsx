import { lazy } from "react"

const TagFormLazy = lazy(() => import("./TagForm"))

export { TagFormLazy as TagForm }
