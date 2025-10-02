import { AppShell, ScrollArea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Routers from "../../Routers";
import { Menu } from "./menu/Menu";
import Header from "./header/Header";

export function ResponsiveLayout() {
    const [opened, { toggle }] = useDisclosure();

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{
                width: 340,
                breakpoint: "sm", // < sm үед sidebar автоматаар Drawer болж хаагдана
                collapsed: { mobile: !opened }, // утасны хэмжээ үед хаагдсан
            }}
            padding="md"
        >
            {/* Header */}
            <AppShell.Header>
                <Header opened={opened} toggle={toggle} />
            </AppShell.Header>

            {/* Sidebar */}
            <AppShell.Navbar p="md">
                <ScrollArea>
                    <Menu />
                </ScrollArea>
            </AppShell.Navbar>

            {/* Main content */}
            <AppShell.Main>
                <Routers />
            </AppShell.Main>
        </AppShell>
    );
}
