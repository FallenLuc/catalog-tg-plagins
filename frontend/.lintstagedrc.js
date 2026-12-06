module.exports = {
	"**/*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
	"**/*.{css,scss}": ["stylelint --fix", "prettier --write"],
	"**/*.{json,html}": "prettier --write",
	"**/*.{ts,tsx}": () => "tsc --noEmit"
}
