import { lazy } from "react"

const LoginFormLazy = lazy(() => import("./LoginForm"))

export { LoginFormLazy as LoginForm }
