/* eslint-disable @typescript-eslint/no-explicit-any */
import { type MantineTheme, type MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = {
    /** Primary color & custom palette */
    primaryColor: "brand",
    colors: {
        brand: [
            "#f0f7ff",
            "#dbe9ff",
            "#b7daff",
            "#8fc7ff",
            "#66b1ff",
            "#3399ff",
            "#0078ff",
            "#005fcc",
            "#004599",
            "#002b66",
        ],
        gray: [
            "#f8f9fa",
            "#f1f3f5",
            "#e9ecef",
            "#dee2e6",
            "#ced4da",
            "#adb5bd",
            "#868e96",
            "#495057",
            "#343a40",
            "#212529",
        ],
    },

    /** Fonts */
    fontFamily: "Verdana, sans-serif",
    headings: {
        fontFamily: "Arial, sans-serif",
        sizes: {
            h1: { fontSize: "32px", lineHeight: "1.2", fontWeight: "700" },
            h2: { fontSize: "28px", lineHeight: "1.3", fontWeight: "600" },
            h3: { fontSize: "24px", lineHeight: "1.4", fontWeight: "600" },
        },
    },
    fontSizes: { xs: "12px", sm: "14px", md: "16px", lg: "20px", xl: "24px" },

    /** Spacing */
    spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px" },

    /** Border radius */
    radius: { xs: "2px", sm: "4px", md: "8px", lg: "16px", xl: "24px" },

    /** Shadows */
    shadows: {
        xs: "0 1px 2px rgba(0,0,0,0.05)",
        sm: "0 1px 3px rgba(0,0,0,0.1)",
        md: "0 4px 6px rgba(0,0,0,0.1)",
        lg: "0 10px 15px rgba(0,0,0,0.15)",
        xl: "0 20px 25px rgba(0,0,0,0.2)",
    },

    /** Component style overrides */
    components: {
        Input: {
            styles: (theme: MantineTheme) => ({
                input: {
                    borderRadius: theme.radius.sm,
                    padding: `${theme.spacing.sm}px ${theme.spacing.md}px`,
                    transition:
                        "border-color 200ms ease, box-shadow 200ms ease",

                    // default style (no error)
                    '&:not([data-error]), &[data-error="false"]': {
                        borderColor: theme.colors.gray[4],
                        "&:focus": {
                            borderColor: theme.colors.brand[6],
                            boxShadow: `0 0 0 2px ${theme.colors.brand[2]}`,
                        },
                    },

                    // error үед style
                    '&[data-error="true"]': {
                        borderColor: theme.colors.red[6],
                        boxShadow: `0 0 0 2px ${theme.colors.red[1]}`,
                    },
                },

                label: {
                    fontWeight: 500,
                    marginBottom: theme.spacing.xs,

                    '&[data-error="true"]': {
                        color: theme.colors.red[6],
                    },
                },

                error: {
                    color: theme.colors.red[6],
                    fontSize: theme.fontSizes.sm,
                    marginTop: theme.spacing.xs,
                },
            }),
        },
        Card: {
            styles: (theme: MantineTheme) => ({
                root: {
                    borderRadius: theme.radius.lg,
                    boxShadow: theme.shadows.md,
                    padding: theme.spacing.md,
                    backgroundColor: theme.colors.gray[0],
                },
            }),
        },
    },
};
