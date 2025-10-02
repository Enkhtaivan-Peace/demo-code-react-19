import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store";
import AppContent from "./AppContent";
import GeneralProvider from "./common/GeneralProvider";

export default function App() {
    return (
        <Provider store={store}>
            <MantineProvider theme={theme}>
                <GeneralProvider>
                    <BrowserRouter>
                        <AppContent />
                    </BrowserRouter>
                </GeneralProvider>
            </MantineProvider>
        </Provider>
    );
}
