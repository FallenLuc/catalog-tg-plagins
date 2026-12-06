import { routes } from "@config/router"
import { Button, Result } from "antd"
import { useNavigate } from "react-router-dom"

function NotFoundPage() {
	const navigate = useNavigate()

	const handleGoHome = () => {
		navigate(routes.catalog.to())
	}

	return (
		<Result
			status="404"
			title="404"
			subTitle="К сожалению, страница, которую вы ищете, не существует."
			extra={
				<Button
					type="primary"
					onClick={handleGoHome}
				>
					На главную
				</Button>
			}
		/>
	)
}

export default NotFoundPage
