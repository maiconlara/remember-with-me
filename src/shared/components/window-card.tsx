import type { ReactNode } from "react";

import { View } from "react-native";

import { cn } from "@/shared/utils";

interface IWindowCardProps {
    children: ReactNode;
    className?: string;
}

/**
 * Soft beige card that keeps together the parts of one item inside a window,
 * such as a setting with its picture, name and control.
 */
export const WindowCard = ({ children, className }: IWindowCardProps) => (
    <View className={cn("rounded-[18px] border-2 border-[#E0C08E] bg-[#FFEFD0] px-3.5 py-2.5", className)}>
        {children}
    </View>
);
