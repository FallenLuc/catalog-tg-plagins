import { lazy } from "react"

const TagsListLazy = lazy(() => import("./TagsList"))

export { TagsListLazy as TagsList }
