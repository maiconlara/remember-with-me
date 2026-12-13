import { View } from "react-native";

import { LucideIcon } from "lucide-react-native";

import { cn, colors, shadows } from "@/shared/utils";

export type TRingedIconTone = "neutral" | "primary" | "green" | "yellow" | "red";

interface IRingedIconProps {
    icon: LucideIcon;
    tone?: TRingedIconTone;
    className?: string;
}

const TONE_STYLES: Record<TRingedIconTone, { ringClassName: string; iconColor: string }> = {
    neutral: { ringClassName: "bg-cream", iconColor: colors.ink.soft },
    primary: { ringClassName: "bg-primary-50", iconColor: colors.accent },
    green: { ringClassName: "bg-green-200", iconColor: colors.green[400] },
    yellow: { ringClassName: "bg-yellow-200", iconColor: colors.yellow[400] },
    red: { ringClassName: "bg-red-200", iconColor: colors.red[400] },
};

/**
 * Icon inside a double ring (soft halo plus white disc), the visual anchor of
 * start, result and empty states.
 */
export const RingedIcon = ({ icon: Icon, tone = "neutral", className }: IRingedIconProps) => {
    const toneStyle = TONE_STYLES[tone];

    return (
        <View className={cn("h-28 w-28 items-center justify-center rounded-full", toneStyle.ringClassName, className)}>
            <View
                className="h-[76px] w-[76px] items-center justify-center rounded-full bg-surface"
                style={shadows.card}
            >
                <Icon size={34} color={toneStyle.iconColor} strokeWidth={1.8} />
            </View>
        </View>
    );
};
