import { Text, View } from "react-native";

import type { BottomTabBarProps } from "expo-router/js-tabs";

import { Brain, ChartLine, type LucideIcon } from "lucide-react-native";

import { PressableScale } from "@/shared/components";
import { cn, colors, shadows } from "@/shared/utils";

interface ITabConfig {
    label: string;
    icon: LucideIcon;
}

const TAB_CONFIG: Record<string, ITabConfig> = {
    index: { label: "Treino", icon: Brain },
    progress: { label: "Evolução", icon: ChartLine },
};

const DOCK_INACTIVE_COLOR = "#A9A99E";

/**
 * Floating dark dock with a pill on the active tab, the same navigation of the Eisenfer app.
 */
export const HomeTabBar = ({ state, emitter, navigateToTab, insets }: BottomTabBarProps) => (
    <View className="w-full max-w-[760px] self-center px-6 pt-3" style={{ paddingBottom: insets.bottom + 12 }}>
        <View className="flex-row rounded-full border border-white/10 bg-dock p-1.5" style={shadows.floating}>
            {state.routes.map((route, index) => {
                const config = TAB_CONFIG[route.name];

                if (!config) return null;

                const { icon: Icon, label } = config;
                const isTabActive = state.index === index;

                const handlePress = () => {
                    if (isTabActive) return;

                    const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });

                    if (!event.defaultPrevented) navigateToTab(route.key);
                };

                return (
                    <PressableScale
                        key={route.key}
                        isDisabled={isTabActive}
                        hasHaptic
                        scaleTo={0.95}
                        onPress={handlePress}
                        accessibilityLabel={label}
                        className={cn(
                            "h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full",
                            isTabActive && "bg-white/20",
                        )}
                    >
                        <Icon size={20} color={isTabActive ? colors.surface : DOCK_INACTIVE_COLOR} strokeWidth={2} />
                        <Text
                            className={cn(
                                "text-base",
                                isTabActive ? "font-semibold text-white" : "font-medium text-[#A9A99E]",
                            )}
                        >
                            {label}
                        </Text>
                    </PressableScale>
                );
            })}
        </View>
    </View>
);
