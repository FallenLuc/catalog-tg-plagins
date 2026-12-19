import type { PayloadAction } from "@reduxjs/toolkit"
import { configureStore } from "@reduxjs/toolkit"
import { act, renderHook } from "@testing-library/react"
import type { ReactNode } from "react"
import { Provider } from "react-redux"
import { buildSlice } from "./buildSlice.helper"

type CounterState = { value: number }

const counterSlice = buildSlice({
	name: "counter",
	initialState: { value: 0 } as CounterState,
	reducers: {
		increment(state) {
			state.value += 1
		},
		add(state, action: PayloadAction<number>) {
			state.value += action.payload
		}
	}
})

const { actions, reducer, useActions } = counterSlice

describe("buildSlice", () => {
	it("работает как createSlice: возвращает actions и reducer", () => {
		expect(actions.increment().type).toBe("counter/increment")
		expect(reducer({ value: 0 }, actions.add(5))).toEqual({ value: 5 })
	})

	it("useActions возвращает action creators, привязанные к dispatch", () => {
		const store = configureStore({ reducer: { counter: reducer } })

		const wrapper = ({ children }: { children: ReactNode }) => (
			<Provider store={store}>{children}</Provider>
		)

		const { result } = renderHook(() => useActions(), { wrapper })

		act(() => {
			result.current.add(10)
		})

		expect(store.getState().counter.value).toBe(10)
	})

	it("useActions мемоизирует привязанные actions между рендерами", () => {
		const store = configureStore({ reducer: { counter: reducer } })

		const wrapper = ({ children }: { children: ReactNode }) => (
			<Provider store={store}>{children}</Provider>
		)

		const { result, rerender } = renderHook(() => useActions(), { wrapper })

		const first = result.current
		rerender()
		const second = result.current

		expect(first).toBe(second)
	})
})
