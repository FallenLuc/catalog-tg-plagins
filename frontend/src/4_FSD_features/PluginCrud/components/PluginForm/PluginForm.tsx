import type { PluginDtoType, PluginWriteDtoType } from "@entities/Plugin"
import { TagSelect, useTags } from "@entities/Tag"
import { Alert, Button, Flex, Form, Input } from "antd"
import { Controller, useForm } from "react-hook-form"
import {
	getPluginCrudErrorMessage,
	getPluginCrudFieldErrors
} from "../../model/helpers/pluginCrudError/pluginCrudError.helper"
import {
	EMPTY_PLUGIN_FORM_VALUES,
	buildPluginWritePayload,
	mapPluginToFormValues
} from "../../model/helpers/pluginForm/pluginForm.helper"
import type { PluginFormValues } from "../../model/types/pluginForm.types"
import ImagesEditor from "./ImagesEditor/ImagesEditor"

type PluginFormProps = {
	initialValues: PluginDtoType | null
	isSubmitting: boolean
	submitText: string
	onSubmit: (payload: PluginWriteDtoType, files: File[]) => Promise<unknown>
	onSuccess: () => void
}

function PluginForm({
	initialValues,
	isSubmitting,
	submitText,
	onSubmit,
	onSuccess
}: PluginFormProps) {
	const {
		control,
		handleSubmit,
		setError,
		clearErrors,
		formState: { errors, isSubmitting: isFormSubmitting }
	} = useForm<PluginFormValues>({
		defaultValues:
			initialValues ? mapPluginToFormValues(initialValues) : EMPTY_PLUGIN_FORM_VALUES
	})

	const { data: tags, isPending: isTagsPending } = useTags()

	const submit = handleSubmit(async values => {
		clearErrors()

		try {
			const { payload, files } = buildPluginWritePayload(values)
			await onSubmit(payload, files)
			onSuccess()
		} catch (error) {
			for (const { field, message } of getPluginCrudFieldErrors(error)) {
				setError(field, { type: "server", message })
			}

			setError("root", {
				type: "server",
				message: getPluginCrudErrorMessage(error)
			})
		}
	})

	return (
		<form
			noValidate
			onSubmit={submit}
		>
			<Flex
				vertical
				gap="var(--gap-s)"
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
					name="name"
					rules={{ required: "Введите название плагина" }}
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
								placeholder="Название плагина"
							/>
						</Form.Item>
					)}
				/>

				<Controller
					control={control}
					name="description"
					render={({ field, fieldState }) => (
						<Form.Item
							label="Описание"
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input.TextArea
								{...field}
								autoSize={{ minRows: 3, maxRows: 8 }}
								placeholder="Описание"
							/>
						</Form.Item>
					)}
				/>

				<Controller
					control={control}
					name="external_url"
					rules={{
						validate: value => {
							const trimmed = value.trim()
							if (!trimmed) {
								return true
							}

							try {
								const url = new URL(trimmed)
								return url.protocol === "http:" || url.protocol === "https:" ?
										true
									:	"Ссылка должна быть абсолютным http/https URL"
							} catch {
								return "Ссылка должна быть абсолютным http/https URL"
							}
						}
					}}
					render={({ field, fieldState }) => (
						<Form.Item
							label="Ссылка на сайт"
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input
								{...field}
								placeholder="https://example.org (необязательно)"
							/>
						</Form.Item>
					)}
				/>

				<Controller
					control={control}
					name="price"
					rules={{ required: "Введите цену" }}
					render={({ field, fieldState }) => (
						<Form.Item
							label="Цена"
							required
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<Input
								{...field}
								placeholder="Например: 1 490 ₽"
							/>
						</Form.Item>
					)}
				/>

				<Controller
					control={control}
					name="tag_ids"
					render={({ field, fieldState }) => (
						<Form.Item
							label="Теги"
							help={fieldState.error?.message}
							validateStatus={fieldState.error ? "error" : undefined}
						>
							<TagSelect
								loading={isTagsPending}
								placeholder="Выберите теги"
								tags={tags ?? []}
								value={field.value}
								onChange={field.onChange}
							/>
						</Form.Item>
					)}
				/>

				<Controller
					control={control}
					name="images"
					render={({ field, fieldState }) => (
						<ImagesEditor
							error={fieldState.error?.message}
							value={field.value}
							onChange={field.onChange}
						/>
					)}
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

export default PluginForm
