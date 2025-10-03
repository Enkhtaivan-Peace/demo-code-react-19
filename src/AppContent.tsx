import { Notifications } from "@mantine/notifications";
import { ResponsiveLayout } from "./ui/layout/ResponsiveLayout";
import { NavigationProgress } from "@mantine/nprogress";
import { useNProgress } from "./common/useNProgress";
import Routers from "./Routers";

function AppContent() {
    useNProgress();
    return (
        <>
            <NavigationProgress />
            <Notifications />
            {/* <ResponsiveLayout /> */}
            <Routers />
        </>
    );
}

export default AppContent;
