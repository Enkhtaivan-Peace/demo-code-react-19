import { Notifications } from "@mantine/notifications";
import { ResponsiveLayout } from "./ui/layout/ResponsiveLayout";
import { NavigationProgress } from "@mantine/nprogress";
import { useNProgress } from "./common/useNProgress";

function AppContent() {
    useNProgress();
    return (
        <>
            <NavigationProgress />
            <Notifications />
            <ResponsiveLayout />
        </>
    );
}

export default AppContent;
