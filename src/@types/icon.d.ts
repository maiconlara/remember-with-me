declare global {
    type TIcon = {
        icon: import("lucide-react-native").LucideIcon;
        size?: number;
        color?: string;
        fill?: string;
    };
}

export {};
