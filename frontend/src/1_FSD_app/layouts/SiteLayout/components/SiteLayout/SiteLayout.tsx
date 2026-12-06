import { Loader } from "@ui/Loader"
import { Footer } from "@widgets/Footer"
import { Header } from "@widgets/Header"
import { Layout } from "antd"
import classNames from "classnames"
import { Suspense } from "react"
import { Outlet } from "react-router-dom"

const { Content } = Layout

export function SiteLayout() {
	return (
		<Layout className={classNames("full_h")}>
			<Header />

			<Content className={classNames("relative")}>
				<Suspense fallback={<Loader />}>
					<Outlet />
				</Suspense>
			</Content>

			<Footer />
		</Layout>
	)
}
