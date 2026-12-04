import fs from "node:fs"
import path from "node:path"

type envMap = Record<string, string>

function parseEnvFile(content: string): envMap {
	const result: envMap = {}

	for (const rawLine of content.split(/\r?\n/)) {
		const line = rawLine.trim()
		if (!line || line.startsWith("#")) {
			continue
		}

		const eq = line.indexOf("=")
		if (eq === -1) {
			continue
		}

		const key = line.slice(0, eq).trim()
		let value = line.slice(eq + 1).trim()

		if (
			(value.startsWith('"') && value.endsWith('"')) ||
			(value.startsWith("'") && value.endsWith("'"))
		) {
			value = value.slice(1, -1)
		}

		if (key) {
			result[key] = value
		}
	}

	return result
}

export function loadEnvLocal(dirname: string): envMap {
	const envPath = path.resolve(dirname, ".env.local")
	if (!fs.existsSync(envPath)) {
		return {}
	}

	return parseEnvFile(fs.readFileSync(envPath, "utf8"))
}

export function readEnvValue(envLocal: envMap, name: string, fallback: string): string {
	const processValue = process.env[name]
	if (processValue !== undefined && processValue !== "") {
		return processValue
	}

	const fileValue = envLocal[name]
	if (fileValue !== undefined && fileValue !== "") {
		return fileValue
	}

	return fallback
}

export function resolveDevPort(raw: string): number {
	const port = Number(raw)
	if (!Number.isInteger(port) || port < 1 || port > 65535) {
		throw new Error(`DEV_PORT должен быть целым числом от 1 до 65535, получено "${raw}"`)
	}

	return port
}

export function resolveProxyTarget(raw: string): string {
	let url: URL
	try {
		url = new URL(raw)
	} catch {
		throw new Error(
			`DEV_PROXY_TARGET должен быть корректным HTTP(S)-адресом, получено "${raw}"`
		)
	}

	if (url.protocol !== "http:" && url.protocol !== "https:") {
		throw new Error(
			`DEV_PROXY_TARGET должен использовать http:// или https://, получено "${raw}"`
		)
	}

	return raw
}
