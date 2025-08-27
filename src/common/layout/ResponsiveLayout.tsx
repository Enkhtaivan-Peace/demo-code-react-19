import { AppShell, Burger, Group, ScrollArea, Code, Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Sidebar } from "./Sidebar";
import { Logo } from "../../ui/Logo";
import Routers from "../../Routers";
import { Menu } from "./menu/Menu";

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
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger
                            opened={opened}
                            onClick={toggle}
                            hiddenFrom="sm"
                            size="sm"
                        />
                        <Logo style={{ width: 100 }} />
                    </Group>
                    <Code fw={700}>v3.1.2</Code>
                </Group>
            </AppShell.Header>

            {/* Sidebar */}
            <AppShell.Navbar p="md">
                <ScrollArea>
                    {/* <Sidebar /> */}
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
