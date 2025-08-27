import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";
import { theme } from "./theme";
import Pages from "./Pages";

export default function App() {
    return (
        <MantineProvider theme={theme}>
            <Notifications />
            <Pages />
        </MantineProvider>
    );
}
