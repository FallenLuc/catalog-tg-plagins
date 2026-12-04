import { createRoot } from "react-dom/client"
import "normalize.css"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import "@styles/index.style.scss"
import { RootComponent } from "./Root"

const rootElement = document.querySelector("#root") || document.body
const root = createRoot(rootElement)

root.render(<RootComponent />)
