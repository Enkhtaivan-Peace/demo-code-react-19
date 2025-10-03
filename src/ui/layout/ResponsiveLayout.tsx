import { AppShell, ScrollArea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Menu } from "./menu/Menu";
import Header from "./header/Header";
import { Outlet } from "react-router-dom";
import Routers from "@/Routers";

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
                <Outlet />
            </AppShell.Main>
        </AppShell>
    );
}
