import React, { createContext, useContext, useEffect, useState } from "react";
import { socket } from "./socket/socket";

type GeneralContextType = {
    isTest: boolean;
    notifications: Array<any>;
    setNotifications: React.Dispatch<React.SetStateAction<Array<any>>>;
    unreadCount: number;
    setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
    isAuthenticated: boolean;
    isLoading: boolean;
    userRole?: "admin" | "user";
    login: () => Promise<void>;
    logout: () => void;
};

const GeneralContext = createContext<GeneralContextType | undefined>(undefined);

function GeneralProvider({ children }: { children: React.ReactNode }) {
    //auth
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [userRole, setUserRole] = useState<"admin" | "user">();

    useEffect(() => {
        // On mount, check token validity with server
        async function checkAuth() {
            try {
                // pretend fetch to validate token
                const res = await fetch("/api/auth/validate");
                const data = await res.json();
                setIsAuthenticated(data.ok);
                setUserRole(data.role);
            } catch {
                setIsAuthenticated(false);
            } finally {
                setIsLoading(false);
            }
        }
        checkAuth();
    }, []);

    const login = async () => {
        // call login API, then:
        setIsAuthenticated(true);
        setUserRole("user");
    };

    const logout = () => {
        // clear token, etc.
        setIsAuthenticated(false);
        setUserRole(undefined);
    };
    //socket
    const [isTest, setIsTest] = useState<boolean>(false);
    const [notifications, setNotifications] = useState<Array<any>>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    console.log("notifications", notifications);

    // notifications өөрчлөгдөх бүрт unreadCount шинэчлэх
    useEffect(() => {
        const count = notifications.filter((n) => !n.isRead).length;
        setUnreadCount(count);
    }, [notifications]);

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
            value={{
                isTest,
                notifications,
                setNotifications,
                unreadCount,
                setUnreadCount,
                isAuthenticated,
                isLoading,
                userRole,
                login,
                logout,
            }}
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
