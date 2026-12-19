/**
 * Генерирует data-URI изображение-заглушку (SVG), которое доступно всегда —
 * без сетевых запросов и файлов, где бы Storybook ни был открыт.
 */
export function makePlaceholderImage(
	label = "Изображение",
	background = "#3a3a3a",
	foreground = "#9a9a9a"
): string {
	const svg = [
		'<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">',
		`<rect width="640" height="420" fill="${background}"/>`,
		`<text x="320" y="210" fill="${foreground}" font-family="Arial, sans-serif" font-size="36" text-anchor="middle" dominant-baseline="middle">${label}</text>`,
		"</svg>"
	].join("")

	return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}
