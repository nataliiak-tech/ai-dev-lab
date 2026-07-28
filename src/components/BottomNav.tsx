import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";

const tabs = [
    { key: "home", label: "Home", icon: "home", path: "/" },
    { key: "chat", label: "AI Guide", icon: "forum", path: "/chat" },
    { key: "saved", label: "Saved", icon: "bookmark", path: "/saved" },
    { key: "profile", label: "Profile", icon: "person", path: "/profile" },
];

export default function BottomNav() {
    const location = useLocation();

    return (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-16 bg-surface/90 backdrop-blur-md border-t border-outline-variant/30">
            {tabs.map((tab) => {
                const isActive = location.pathname === tab.path;
                return (
                    <Link
                        key={tab.key}
                        to={tab.path}
                        className={
                            isActive
                                ? "flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-4 py-1 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                                : "flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 transition-all px-4 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        }
                    >
                        <Icon name={tab.icon} className={isActive ? "fill-icon" : ""} />
                        <span className="text-xs font-medium">{tab.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}