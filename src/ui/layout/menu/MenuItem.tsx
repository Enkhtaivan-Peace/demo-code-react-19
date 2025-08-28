import { useState } from "react";
import { Collapse, Group, ThemeIcon, UnstyledButton, Box } from "@mantine/core";
import { IconChevronRight } from "@tabler/icons-react";

import classes from "./MenuItem.module.css"; // CSS module
import { NavLinkItem } from "./type";
import { Link, useLocation } from "react-router-dom";

interface MenuItemProps {
    item: NavLinkItem;
}

export function MenuItem({ item }: MenuItemProps) {
    const location = useLocation();
    const isActive = item.path === location.pathname;
    const hasLinks = item.links && item.links.length > 0;
    const [opened, setOpened] = useState(item.initiallyOpened || false);

    const handleToggle = () => {
        if (hasLinks) setOpened((o) => !o);
    };

    const buttonContent = (
        <Group justify="space-between" gap={0}>
            <Group p="xs">
                {item.icon && (
                    <ThemeIcon variant="light" size={30}>
                        <item.icon size={18} />
                    </ThemeIcon>
                )}
                <Box>{item.label}</Box>
            </Group>

            {hasLinks && (
                <IconChevronRight
                    className={classes.chevron}
                    style={{ transform: opened ? "rotate(-90deg)" : "none" }}
                    size={16}
                    stroke={1.5}
                />
            )}
        </Group>
    );

    return (
        <>
            {item.path ? (
                <Link
                    to={item.path}
                    className={`${classes.control} ${
                        isActive ? classes.active : ""
                    } decoration-none`}
                >
                    {buttonContent}
                </Link>
            ) : (
                <UnstyledButton
                    onClick={handleToggle}
                    className={`${classes.control} ${
                        isActive ? classes.active : ""
                    }`}
                >
                    {buttonContent}
                </UnstyledButton>
            )}

            {hasLinks && (
                <Collapse in={opened}>
                    <Box ml="xl">
                        {item.links!.map((sub) => (
                            <MenuItem key={sub.label} item={sub} />
                        ))}
                    </Box>
                </Collapse>
            )}
        </>
    );
}
