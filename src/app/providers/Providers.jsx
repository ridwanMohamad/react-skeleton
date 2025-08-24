import { Provider } from "react-redux"
import { store } from "@/app/store/store"
import { BrowserRouter } from "react-router-dom"

export const Providers = ({ children }) => {
    return (
        <Provider store={store}>
            <BrowserRouter>{children}</BrowserRouter>
        </Provider>
    )
    }