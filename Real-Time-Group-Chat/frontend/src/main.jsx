import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { store } from "./store/store.js";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <div>
        <Provider store={store}>
            <App />
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: "#202c33",
                        color: "#e9edef",
                        border: "1px solid #34454e"
                    }
                }}
            />
        </Provider>
    </div>

);