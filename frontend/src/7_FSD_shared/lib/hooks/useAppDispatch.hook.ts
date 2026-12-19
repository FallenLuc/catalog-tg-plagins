import { type AppDispatchType } from "@store"
import { useDispatch } from "react-redux"

export const useAppDispatch = useDispatch.withTypes<AppDispatchType>()
