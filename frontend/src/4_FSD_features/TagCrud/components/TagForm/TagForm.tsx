import type { TagWriteDtoType } from "@entities/Tag"
import { Alert, Button, Flex, Form, Input } from "antd"
import { Controller, useForm } from "react-hook-form"
import { getTagCrudErrorMessage } from "../../model/helpers/tagCrudError/tagCrudError.helper"

const EMPTY_VALUES: TagWriteDtoType = {
	text: "",
	telegram_channel_id: null
}

type TagFormProps = {
	initialValues: TagWriteDtoType | null
	isSubmitting: boolean
	submitText: string
	onSubmit: (values: TagWriteDtoType) => Promise<unknown>
	onSuccess: () => void
}

function TagForm({ initialValues, isSubmitting, submitText, onSubmit, onSuccess }: TagFormProps) {
	const {
		control,
		handleSubmit,
		setError,
		clearErrors,
		formState: { errors, isSubmitting: isFormSubmitting }
	} = useForm<TagWriteDtoType>({
		defaultValues: initialValues ?? EMPTY_VALUES
	})

	const submit = handleSubmit(async values => {
		clearErrors("root")

		try {
			await onSubmit({
				text: values.text.trim(),
				telegram_channel_id: values.telegram_channel_id?.trim() || null
			})
			onSuccess()
		} catch (error) {
			setError("root", {
				type: "server",
				message: getTagCrudErrorMessage(error)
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
					name="text"
					render={({ field, fieldState }) => (
						<Form.Item
							label="Название"
							required
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input
								{...field}
								autoFocus
								placeholder="Название тега"
							/>
						</Form.Item>
					)}
					rules={{ required: "Введите название тега" }}
				/>

				<Controller
					control={control}
					name="telegram_channel_id"
					render={({ field, fieldState }) => (
						<Form.Item
							label="ID канала"
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input
								value={field.value ?? ""}
								onChange={event =>
									field.onChange(
										event.target.value === "" ? null : event.target.value
									)
								}
								placeholder="Необязательно"
							/>
						</Form.Item>
					)}
					rules={{
						validate: value => {
							if (!value) {
								return true
							}

							return /^-?\d+$/.test(value.trim()) || "ID канала должен быть числом"
						}
					}}
				/>

				<Button
					block
					htmlType="submit"
					loading={isFormSubmitting || isSubmitting}
					type="primary"
				>
					{submitText}
				</Button>
			</Flex>
		</form>
	)
}

export default TagForm
