import "@testing-library/jest-dom"
import "whatwg-fetch"
import ResizeObserver from "resize-observer-polyfill"
import { TextDecoder, TextEncoder } from "node:util"
import { intersectionObserverMock } from "./mocks/intersectionObserver.mock"

global.ResizeObserver = ResizeObserver

// Иконки antd в тестах не несут смысловой нагрузки — подменяем любой
// именованный экспорт пустым компонентом.
jest.mock("@ant-design/icons", () => {
	const MockIcon = () => null

	return new Proxy(
		{ __esModule: true },
		{
			get: (_target, prop) => {
				if (prop === "__esModule") return true
				return MockIcon
			}
		}
	)
})

window.IntersectionObserver = jest.fn().mockImplementation(intersectionObserverMock)

// react-router v7 полагается на TextEncoder/TextDecoder, которых нет в jsdom
Object.assign(globalThis, { TextEncoder, TextDecoder })

// jsdom не реализует matchMedia (нужен для useBreakpoint)
Object.defineProperty(window, "matchMedia", {
	writable: true,
	value: jest.fn().mockImplementation((query: string) => ({
		matches: false,
		media: query,
		onchange: null,
		addEventListener: jest.fn(),
		removeEventListener: jest.fn(),
		addListener: jest.fn(),
		removeListener: jest.fn(),
		dispatchEvent: jest.fn()
	}))
})
