import type { LoginCredentials } from "@processes/Authorization"
import { Alert, Button, Flex, Form, Input } from "antd"
import { Controller, useForm } from "react-hook-form"
import { getLoginErrorMessage } from "../../model/helpers/authError/authError.helper"

type LoginFormValues = LoginCredentials

type LoginFormProps = {
	isPending: boolean
	onClose: () => void
	onSubmit: (credentials: LoginCredentials) => Promise<unknown>
}

function LoginForm({ isPending, onClose, onSubmit }: LoginFormProps) {
	const {
		control,
		handleSubmit,
		setError,
		clearErrors,
		formState: { errors, isSubmitting }
	} = useForm<LoginFormValues>({
		defaultValues: {
			username: "",
			password: ""
		}
	})

	const submit = handleSubmit(async values => {
		clearErrors("root")

		try {
			await onSubmit({
				username: values.username.trim(),
				password: values.password
			})
			onClose()
		} catch (error) {
			setError("root", {
				type: "server",
				message: getLoginErrorMessage(error)
			})
		}
	})

	return (
		<form
			noValidate
			onSubmit={submit}
		>
			<Flex
				gap="var(--gap-s)"
				vertical
			>
				{errors.root && (
					<Alert
						showIcon
						title={errors.root.message}
						type="error"
					/>
				)}

				<Controller
					control={control}
					name="username"
					render={({ field, fieldState }) => (
						<Form.Item
							label="Логин"
							required
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input
								{...field}
								autoComplete="username"
								autoFocus
								placeholder="Логин"
							/>
						</Form.Item>
					)}
					rules={{ required: "Введите логин" }}
				/>

				<Controller
					control={control}
					name="password"
					render={({ field, fieldState }) => (
						<Form.Item
							label="Пароль"
							required
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input.Password
								{...field}
								autoComplete="current-password"
								placeholder="Пароль"
							/>
						</Form.Item>
					)}
					rules={{ required: "Введите пароль" }}
				/>

				<Button
					block
					htmlType="submit"
					loading={isSubmitting || isPending}
					type="primary"
				>
					Войти
				</Button>
			</Flex>
		</form>
	)
}

export default LoginForm
