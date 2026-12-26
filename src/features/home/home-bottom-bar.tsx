import type { ReactNode } from "react";

import { View } from "react-native";

import { type Href, useRouter } from "expo-router";

import { ART, type TArtName } from "@/shared/art";
import {
    BundledImage,
    GOLD_STOPS,
    type IGradientStop,
    MascotAvatar,
    OutlinedText,
    PressableScale,
    VerticalGradient,
} from "@/shared/components";

import { BOTTOM_BAR_LABEL_HEIGHT, CAN_EXIT_APP } from "./title-scene-layout";

interface IHomeBottomBarProps {
    iconSize: number;
}

interface IBottomBarItemProps {
    label: string;
    destination: Href;
    hasDivider?: boolean;
    children: ReactNode;
    testID: string;
}

interface IBottomBarPictureProps {
    artName: TArtName;
    size: number;
}

const MAX_ITEMS_WIDTH = 520;
const ICON_RISE_RATIO = 0.34;
const AVATAR_SIZE_RATIO = 0.94;
const GOLD_EDGE_HEIGHT = 9;
const LABEL_FONT_SIZE = 17;
const LABEL_MAX_FONT_SCALE = 1.2;
const PRESSED_SCALE = 0.92;

const BAR_STOPS: readonly IGradientStop[] = [
    { offset: 0, color: "#A34A12" },
    { offset: 0.3, color: "#7D2C00" },
    { offset: 1, color: "#632100" },
];

const BottomBarPicture = ({ artName, size }: IBottomBarPictureProps) => (
    <BundledImage source={ART[artName]} contentFit="contain" style={{ width: size, height: size }} accessible={false} />
);

const BottomBarItem = ({ label, destination, hasDivider = false, children, testID }: IBottomBarItemProps) => {
    const router = useRouter();

    return (
        <View className="flex-1">
            {hasDivider ? <View className="absolute bottom-0 left-0 top-1/2 w-0.5 bg-black/25" /> : null}
            <PressableScale
                className="flex-1 items-center"
                scaleTo={PRESSED_SCALE}
                hasTapFeedback
                onPress={() => router.push(destination)}
                accessibilityLabel={label}
                testID={testID}
            >
                {children}
                <View className="justify-center" style={{ height: BOTTOM_BAR_LABEL_HEIGHT }}>
                    <OutlinedText
                        text={label}
                        fontSize={LABEL_FONT_SIZE}
                        maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
                    />
                </View>
            </PressableScale>
        </View>
    );
};

/**
 * Wooden bar with a golden edge at the bottom of the home: the account, the
 * shop, the settings and, on Android, the exit, each with its name written
 * under the picture. The pictures stand out above the bar.
 *
 * @param iconSize - Side of each picture, from the layout of the title scene.
 */
export const HomeBottomBar = ({ iconSize }: IHomeBottomBarProps) => (
    <View className="flex-1">
        <View className="absolute bottom-0 left-0 right-0" style={{ top: iconSize * ICON_RISE_RATIO }}>
            <VerticalGradient stops={BAR_STOPS} />
            <View className="border-b-2 border-t-[2.5px] border-outline" style={{ height: GOLD_EDGE_HEIGHT }}>
                <VerticalGradient stops={GOLD_STOPS} />
            </View>
        </View>

        <View className="w-full flex-1 flex-row self-center" style={{ maxWidth: MAX_ITEMS_WIDTH }}>
            <BottomBarItem label="Conta" destination="/google-account" testID="home-account">
                <View className="items-center justify-center" style={{ width: iconSize, height: iconSize }}>
                    <MascotAvatar size={Math.round(iconSize * AVATAR_SIZE_RATIO)} />
                </View>
            </BottomBarItem>
            <BottomBarItem label="Loja" destination="/shop" hasDivider testID="home-shop">
                <BottomBarPicture artName="shopIcon" size={iconSize} />
            </BottomBarItem>
            <BottomBarItem label="Ajustes" destination="/settings" hasDivider testID="home-settings">
                <BottomBarPicture artName="settingsIcon" size={iconSize} />
            </BottomBarItem>
            {CAN_EXIT_APP ? (
                <BottomBarItem label="Sair" destination="/exit" hasDivider testID="home-exit">
                    <BottomBarPicture artName="exitIcon" size={iconSize} />
                </BottomBarItem>
            ) : null}
        </View>
    </View>
);
