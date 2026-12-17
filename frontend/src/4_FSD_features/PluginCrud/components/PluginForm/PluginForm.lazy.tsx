import { lazy } from "react"

const PluginFormLazy = lazy(() => import("./PluginForm"))

export { PluginFormLazy as PluginForm }
