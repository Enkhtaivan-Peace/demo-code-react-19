import { Box, ScrollArea } from "@mantine/core";
import { MenuItem } from "./MenuItem";
import { NAV_LINKS } from "./NAV_LINKS";

export function Menu() {
    return (
        <ScrollArea style={{ height: "100%" }}>
            <Box p="xs">
                {NAV_LINKS.map((item) => (
                    <MenuItem key={item.label} item={item} />
                ))}
            </Box>
        </ScrollArea>
    );
}
