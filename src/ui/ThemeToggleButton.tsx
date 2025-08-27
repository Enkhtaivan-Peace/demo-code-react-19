import {
    useComputedColorScheme,
    useMantineColorScheme,
    Switch,
} from "@mantine/core";
import { IconSun, IconMoonStars } from "@tabler/icons-react";

function ThemeToggleButton() {
    const { setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme("light", {
        getInitialValueInEffect: true,
    });
    const toggleColorScheme = () => {
        setColorScheme(computedColorScheme === "dark" ? "light" : "dark");
    };
    return (
        <Switch
            size="md"
            color="dark.4"
            onLabel={
                <IconSun
                    size={16}
                    stroke={2.5}
                    color="var(--mantine-color-yellow-4)"
                />
            }
            offLabel={
                <IconMoonStars
                    size={16}
                    stroke={2.5}
                    color="var(--mantine-color-blue-6)"
                />
            }
            checked={computedColorScheme === "dark"}
            onChange={(event) => {
                console.log(event);
                toggleColorScheme();
            }}
        />
    );
}

export default ThemeToggleButton;
