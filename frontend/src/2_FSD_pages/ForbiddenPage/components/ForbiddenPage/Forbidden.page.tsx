import { routes } from "@config/router"
import { Button, Result } from "antd"
import { useNavigate } from "react-router-dom"

function ForbiddenPage() {
	const navigate = useNavigate()

	const handleGoHome = () => {
		navigate(routes.catalog.to())
	}

	return (
		<Result
			status="403"
			title="403"
			subTitle="К сожалению, у вас нет доступа к этой странице."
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

export default ForbiddenPage
