import { REQUEST_PATHS } from "@api/constants/requestPath.constant"
import { requestAxios } from "@api/helpers/requestAxios.helper"
import { useEffect, useState } from "react"

function checkHealth() {
	return requestAxios({
		method: "GET",
		path: REQUEST_PATHS.health
	})
}

function CatalogPage() {
	const [check, setCheck] = useState(false)
	useEffect(() => {
		;(async () => {
			await checkHealth()
			setCheck(true)
		})()
	}, [])

	return (
		<>
			<h1>привет мир</h1>
			{check && <h1>Все ок</h1>}
		</>
	)
}

export default CatalogPage
