import { type AppDispatchType } from "@store/model/storeTypes/appStoreType"
import { useDispatch } from "react-redux"

export const useAppDispatch = useDispatch.withTypes<AppDispatchType>()
