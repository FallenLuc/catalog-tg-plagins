import fs from "node:fs"
import path from "node:path"

export function getBrowserslistQueries(): string[] {
	const root = path.resolve(__dirname, "..", "..", "..")
	const content = fs.readFileSync(path.join(root, ".browserslistrc"), "utf8")

	return content
		.split(/\r?\n/)
		.map(line => line.trim())
		.filter(line => line.length > 0 && !line.startsWith("#"))
}
