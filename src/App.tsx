import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { theme } from "./theme";
import { ResponsiveLayout } from "./ui/layout/ResponsiveLayout";
import { BrowserRouter } from "react-router-dom";
import "@mantine/notifications/styles.css";
import "./style.css";
import { Provider } from "react-redux";
import { store } from "./store/store";
export default function App() {
    return (
        <Provider store={store}>
            <MantineProvider theme={theme}>
                <BrowserRouter>
                    <Notifications />
                    <ResponsiveLayout />
                </BrowserRouter>
            </MantineProvider>
        </Provider>
    );
}
