import { ErrorBoundaryProvider } from "@providers/ErrorBoundaryProvider"
import { QueryProvider } from "@providers/QueryProvider"
import { RouterProvider } from "@providers/RouterProvider"

function App() {
	return (
		<div className={"app"}>
			<ErrorBoundaryProvider>
				<QueryProvider>
					<RouterProvider />
				</QueryProvider>
			</ErrorBoundaryProvider>
		</div>
	)
}

export default App
