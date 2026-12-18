import "@testing-library/jest-dom"
import "whatwg-fetch"
import ResizeObserver from "resize-observer-polyfill"
import { TextDecoder, TextEncoder } from "node:util"
import { intersectionObserverMock } from "./mocks/intersectionObserver.mock"

global.ResizeObserver = ResizeObserver

window.IntersectionObserver = jest.fn().mockImplementation(intersectionObserverMock)

// react-router v7 полагается на TextEncoder/TextDecoder, которых нет в jsdom
Object.assign(globalThis, { TextEncoder, TextDecoder })
