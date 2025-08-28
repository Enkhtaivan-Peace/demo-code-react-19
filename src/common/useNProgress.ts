import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
    startNavigationProgress,
    completeNavigationProgress,
} from "@mantine/nprogress";

export function useNProgress() {
    const location = useLocation();

    useEffect(() => {
        startNavigationProgress(); // route өөрчлөгдөхөд эхлүүлнэ
        // жоохон delay хийж дууссан мэт болгоно
        const timer = setTimeout(() => {
            completeNavigationProgress();
        }, 500);

        return () => clearTimeout(timer);
    }, [location]);
}
