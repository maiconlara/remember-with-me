import { ReactNode } from "react";

import { ScrollView, Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ChevronLeft } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { colors } from "@/shared/utils";

import { PaintedBackground } from "./painted-background";
import { IconButton } from "./ui/icon-button";

interface IPageLayoutProps {
    title: string;
    children: ReactNode;
}

const MAX_CONTENT_WIDTH = 712;

/**
 * Frame of the menu pages (games list, progress): painted sky background, a
 * back button with the page title and the scrollable content.
 */
export const PageLayout = ({ title, children }: IPageLayoutProps) => {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const goBack = () => (router.canGoBack() ? router.back() : router.replace("/"));

    return (
        <PaintedBackground source={ART.pageBackground}>
            <View
                className="w-full max-w-[760px] flex-row items-center gap-3 self-center px-5 pb-3"
                style={{ paddingTop: insets.top + 12 }}
            >
                <IconButton
                    icon={ChevronLeft}
                    iconSize={26}
                    onPress={goBack}
                    accessibilityLabel="Voltar ao início"
                    iconColor={colors.outline}
                    className="border-[3px] border-outline bg-[#FFF8EC] active:bg-cream"
                />
                <Text className="flex-1 font-display text-[32px] leading-10 text-outline" numberOfLines={1}>
                    {title}
                </Text>
            </View>

            <ScrollView
                contentContainerStyle={{
                    flexGrow: 1,
                    paddingHorizontal: 24,
                    paddingTop: 8,
                    paddingBottom: insets.bottom + 24,
                }}
                showsVerticalScrollIndicator={false}
            >
                <View className="w-full self-center" style={{ maxWidth: MAX_CONTENT_WIDTH }}>
                    {children}
                </View>
            </ScrollView>
        </PaintedBackground>
    );
};
