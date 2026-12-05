import { MainPage } from "@pages/MainPage"
import { Suspense } from "react"
import { Routes } from "react-router-dom"

export function RouterProvider() {
	const fallbackPage = <></>

	return (
		<Suspense fallback={fallbackPage}>
			<Routes>
				<MainPage />
			</Routes>
		</Suspense>
	)
}
