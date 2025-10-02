import {
    IconGauge,
    IconNotes,
    IconCalendarStats,
    IconPresentationAnalytics,
    IconFileAnalytics,
    IconAdjustments,
    IconLock,
} from "@tabler/icons-react";
import { NavLinkItem } from "./type";

export const NAV_LINKS: NavLinkItem[] = [
    {
        label: "Нүүр",
        icon: IconGauge,
        path: "/dashboard",
    },
    {
        label: "Хэрэглэгч",
        icon: IconGauge,
        path: "/users",
    },
    {
        label: "Бүтээгдэхүүн",
        icon: IconGauge,
        path: "/products",
    },
    {
        label: "Market news",
        icon: IconNotes,
        initiallyOpened: true,
        links: [
            { label: "Overview", path: "/overview" },
            { label: "Forecasts", path: "/forecast" },
            { label: "Outlook", path: "/outlook" },
            { label: "Real time", path: "/realtime" },
        ],
    },
    {
        label: "Releases",
        icon: IconCalendarStats,
        links: [
            { label: "Upcoming releases", path: "/" },
            { label: "Previous releases", path: "/about" },
            { label: "Releases schedule", path: "/dashboard" },
        ],
    },
    {
        label: "Notifications",
        icon: IconPresentationAnalytics,
        path: "/notifications",
    },
    {
        label: "Contracts",
        icon: IconFileAnalytics,
        path: "/contracts",
    },
    {
        label: "Settings",
        icon: IconAdjustments,
        path: "/settings",
    },
    {
        label: "Security",
        icon: IconLock,
        links: [
            { label: "Enable 2FA", path: "/security/2fa" },
            { label: "Change password", path: "/security/password" },
            {
                label: "Recovery codes",
                path: "/security/recovery",
                // links: [
                //     {
                //         label: "3 nested",
                //         path: "security/2fa/3nested",
                //     },
                // ],
            },
        ],
    },
];
