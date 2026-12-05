import { ErrorBoundaryProvider } from "@providers/ErrorBoundaryProvider"
import { RouterProvider } from "@providers/RouterProvider"

function App() {
	return (
		<div className={"app"}>
			<ErrorBoundaryProvider>
				<RouterProvider />
			</ErrorBoundaryProvider>
		</div>
	)
}

export default App
