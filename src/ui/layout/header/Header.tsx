import { useGeneral } from "@/common/GeneralProvider";
import { Logo } from "@/ui/Logo";
import ThemeToggleButton from "@/ui/ThemeToggleButton";
import {
    Group,
    Burger,
    Flex,
    Code,
    ActionIcon,
    Indicator,
    Menu,
    ScrollArea,
} from "@mantine/core";
import { IconBell } from "@tabler/icons-react";

function Header({ opened, toggle }: { opened: boolean; toggle: () => void }) {
    const { notifications, unreadCount, setUnreadCount } = useGeneral();
    return (
        <Group h="100%" px="md" justify="space-between">
            <Group>
                <Burger
                    opened={opened}
                    onClick={toggle}
                    hiddenFrom="sm"
                    size="sm"
                />
                <Flex align="center" gap={10}>
                    <Logo style={{ width: 100 }} />
                    <Code fw={700}>v3.1.2</Code>
                </Flex>
            </Group>
            <Group>
                {/* Notification Bell */}
                <Menu shadow="md" width={250} position="bottom-end">
                    <Menu.Target>
                        <Indicator
                            label={unreadCount}
                            size={16}
                            color="red"
                            disabled={unreadCount === 0}
                        >
                            <ActionIcon variant="subtle" size="lg">
                                <IconBell size={22} />
                            </ActionIcon>
                        </Indicator>
                    </Menu.Target>

                    <Menu.Dropdown>
                        <Menu.Label>Notifications</Menu.Label>
                        <ScrollArea h={200}>
                            {notifications.length > 0 ? (
                                notifications.map((n) => (
                                    <Menu.Item key={n.id}>
                                        {!n.isRead && (
                                            <Flex align="center" gap={10}>
                                                <Code color="red">new</Code>
                                                <h5>{n.name}</h5>
                                            </Flex>
                                        )}
                                    </Menu.Item>
                                ))
                            ) : (
                                <Menu.Item disabled>No notifications</Menu.Item>
                            )}
                        </ScrollArea>
                        <Menu.Divider />
                        <Menu.Item
                            onClick={() => setUnreadCount(0)}
                            color="blue"
                        >
                            Mark all as read
                        </Menu.Item>
                    </Menu.Dropdown>
                </Menu>

                <ThemeToggleButton />
            </Group>
        </Group>
    );
}

export default Header;
