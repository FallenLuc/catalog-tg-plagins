import { lazy } from "react"

const PluginPageLazy = lazy(() => import("./Plugin.page"))

export { PluginPageLazy as PluginPage }
