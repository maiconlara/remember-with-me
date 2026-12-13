import { Text, View } from "react-native";

import type { BottomTabBarProps } from "expo-router/js-tabs";

import { PressableScale } from "@/shared/components";
import { Illustration, type TIllustrationName } from "@/shared/illustrations";
import { cn, shadows } from "@/shared/utils";

interface ITabConfig {
    label: string;
    illustration: TIllustrationName;
}

const TAB_CONFIG: Record<string, ITabConfig> = {
    index: { label: "Jogar", illustration: "puzzlePiece" },
    progress: { label: "Evolução", illustration: "trophy" },
};

const INACTIVE_ILLUSTRATION_OPACITY = 0.55;

/**
 * Floating light bar with a big colored picture on each tab, so the two
 * places of the app are recognized at a glance.
 */
export const HomeTabBar = ({ state, emitter, navigateToTab, insets }: BottomTabBarProps) => (
    <View className="w-full max-w-[760px] self-center px-5 pt-2" style={{ paddingBottom: insets.bottom + 12 }}>
        <View className="flex-row gap-2 rounded-[28px] border-2 border-cream bg-surface p-2" style={shadows.card}>
            {state.routes.map((route, index) => {
                const config = TAB_CONFIG[route.name];

                if (!config) return null;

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
                        accessibilityLabel={config.label}
                        className={cn(
                            "h-16 flex-1 flex-row items-center justify-center gap-2.5 rounded-[20px]",
                            isTabActive && "bg-primary-50",
                        )}
                    >
                        <Illustration
                            name={config.illustration}
                            size={32}
                            style={{ opacity: isTabActive ? 1 : INACTIVE_ILLUSTRATION_OPACITY }}
                        />
                        <Text
                            className={cn(
                                "text-lg",
                                isTabActive ? "font-bold text-accent" : "font-semibold text-ink-soft",
                            )}
                        >
                            {config.label}
                        </Text>
                    </PressableScale>
                );
            })}
        </View>
    </View>
);
