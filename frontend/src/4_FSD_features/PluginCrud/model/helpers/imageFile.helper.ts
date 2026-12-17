const ALLOWED_IMAGE_TYPES: ReadonlySet<string> = new Set(["image/jpeg", "image/png", "image/webp"])

const MAX_IMAGE_BYTES = 5 * 1024 * 1024

export const MAX_IMAGES_PER_PLUGIN = 10

export function getImageFileError(file: File): string | null {
	if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
		return "Поддерживаются только JPEG, PNG и WebP"
	}

	if (file.size > MAX_IMAGE_BYTES) {
		return "Файл не должен превышать 5 МиБ"
	}

	return null
}
