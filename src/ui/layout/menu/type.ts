export interface NavLinkItem {
    label: string; // Цэсний нэр
    icon?: React.FC<any>; // Icon component
    path?: string; // React Router руу холбогдох route
    initiallyOpened?: boolean; // Nested link-үүд анх нээлттэй эсэх
    links?: NavLinkItem[]; // Хүүхэд links (nested)
}
