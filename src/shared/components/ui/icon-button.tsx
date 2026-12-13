import { LucideIcon } from "lucide-react-native";

import { cn, colors } from "@/shared/utils";

import { PressableScale } from "../pressable-scale";

interface IIconButtonProps {
    icon: LucideIcon;
    onPress?: () => void;
    accessibilityLabel: string;
    className?: string;
    iconSize?: number;
    iconColor?: string;
    isDisabled?: boolean;
}

export const IconButton = ({
    icon: Icon,
    onPress,
    accessibilityLabel,
    className,
    iconSize = 22,
    iconColor = colors.ink.soft,
    isDisabled = false,
}: IIconButtonProps) => (
    <PressableScale
        onPress={onPress}
        isDisabled={isDisabled}
        scaleTo={0.92}
        accessibilityLabel={accessibilityLabel}
        className={cn(
            "h-12 w-12 items-center justify-center rounded-full bg-cream active:bg-line",
            isDisabled && "opacity-50",
            className,
        )}
    >
        <Icon size={iconSize} color={iconColor} strokeWidth={2.2} />
    </PressableScale>
);
