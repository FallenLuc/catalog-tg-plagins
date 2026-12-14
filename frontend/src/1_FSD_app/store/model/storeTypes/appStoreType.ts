import type { createReduxStore } from "../../store"

export type AppStoreType = ReturnType<typeof createReduxStore>

export type AppDispatchType = AppStoreType["dispatch"]
