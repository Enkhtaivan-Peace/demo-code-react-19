import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { theme } from "./theme";
import { ResponsiveLayout } from "./common/layout/ResponsiveLayout";
import { BrowserRouter } from "react-router-dom";
import "@mantine/notifications/styles.css";
import "./style.css";
export default function App() {
    return (
        <MantineProvider theme={theme}>
            <BrowserRouter>
                <Notifications />
                <ResponsiveLayout />
            </BrowserRouter>
        </MantineProvider>
    );
}
