import React, { createContext, useContext, useEffect, useState } from "react";
import { socket } from "./socket/socket";
type GeneralContextType = {
    isTest: boolean;
    notifications: Array<any>;
    unreadCount: number;
    setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
};

const GeneralContext = createContext<GeneralContextType | undefined>(undefined);

function GeneralProvider({ children }: { children: React.ReactNode }) {
    const [isTest, setIsTest] = useState<boolean>(false);
    const [notifications, setNotifications] = useState<Array<any>>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    console.log("notifications", notifications);

    // Socket сонсох
    useEffect(() => {
        socket.on("connect", () => {
            console.log("socket холболт амжилттай");
        });
        socket.on("notification:new", (payload) => {
            setNotifications((prev) => [payload.data, ...prev]); // шинэ notification эхэнд
        });

        socket.on("notification:updated", (payload) => {
            setNotifications((prev) =>
                prev.map((n) => (n.id === payload.data.id ? payload.data : n))
            );
        });

        socket.on("notification:deleted", ({ id }) => {
            setNotifications((prev) => prev.filter((n) => n.id !== id));
        });

        return () => {
            socket.off("notification:new");
            socket.off("notification:updated");
            socket.off("notification:deleted");
        };
    }, []);

    return (
        <GeneralContext.Provider
            value={{ isTest, notifications, unreadCount, setUnreadCount }}
        >
            {children}
        </GeneralContext.Provider>
    );
}

export const useGeneral = () => {
    const context = useContext(GeneralContext);
    if (!context) {
        throw new Error("useGeneral must be used within a GeneralProvider");
    }
    return context;
};
export default GeneralProvider;
