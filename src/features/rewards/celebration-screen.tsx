import { type ReactNode, type Ref, useRef, useState } from "react";

import { type HostInstance, type LayoutChangeEvent, ScrollView, type ScrollViewInstance, View } from "react-native";

import { ART, type TArtName } from "@/shared/art";
import { ActionShelf, ArchedTitle, PaintedBackground, WoodenFrame } from "@/shared/components";

import { BreathingMascot, type TMascotPose, useGetHatRoomRatio } from "@/features/mascot";

import { PlayerStatusHeaderFrame } from "./player-status-header";

interface ICelebrationScreenProps {
    background: TArtName;
    mascotPose: TMascotPose;
    largestMascotSize: number;
    title: string;
    largestTitleSize: number;
    statusBar: ReactNode;
    children: ReactNode;
    shelf: ReactNode;
    belowWindow?: ReactNode;
    overlay?: ReactNode;
    stageRef: Ref<HostInstance>;
    onStageLayout?: () => void;
}

const MAX_WINDOW_WIDTH = 420;
const AREA_PADDING_TOP = 8;
const AREA_PADDING_BOTTOM = 18;
const MIN_MASCOT_SIZE = 84;
const BELOW_WINDOW_GAP = 24;
const MASCOT_BEHIND_TITLE_RATIO = 1.15;
const TITLE_OVER_WINDOW_RATIO = 0.92;
const WINDOW_PADDING_TOP_RATIO = 0.55;

/**
 * Screen of the good moments, the end of a round and of the daily training:
 * the level and the peanuts on top, the mascot standing behind a wooden window
 * with an arched golden title, and the shelf with what to do next. The mascot
 * takes the height the window leaves free and stays away when there is none,
 * so the window shows without scrolling.
 *
 * @param belowWindow - More boards under the window. The screen scrolls to them
 *             as soon as they show up.
 * @param overlay - Drawn over everything, such as the flying peanuts.
 * @param stageRef - Gives the place of the whole screen, which `overlay` fills.
 */
export const CelebrationScreen = ({
    background,
    mascotPose,
    largestMascotSize,
    title,
    largestTitleSize,
    statusBar,
    children,
    shelf,
    belowWindow,
    overlay,
    stageRef,
    onStageLayout,
}: ICelebrationScreenProps) => {
    const [areaHeight, setAreaHeight] = useState<number | null>(null);
    const [blockHeight, setBlockHeight] = useState<number | null>(null);
    const [belowWindowHeight, setBelowWindowHeight] = useState(0);
    const scrollViewRef = useRef<ScrollViewInstance>(null);

    const hatRoomRatio = useGetHatRoomRatio(mascotPose);
    const isMeasured = areaHeight !== null && blockHeight !== null;
    const freeHeight = isMeasured ? areaHeight - AREA_PADDING_TOP - AREA_PADDING_BOTTOM - blockHeight : 0;
    const mascotBehindTitle = largestTitleSize * MASCOT_BEHIND_TITLE_RATIO;
    const fittingMascotSize = Math.floor(
        Math.min((freeHeight + mascotBehindTitle) / (1 + hatRoomRatio), largestMascotSize),
    );
    const hatRoom = fittingMascotSize * hatRoomRatio;
    const hasMascot = isMeasured && fittingMascotSize >= MIN_MASCOT_SIZE;
    const spareHeight = Math.max(0, freeHeight - (hasMascot ? hatRoom + fittingMascotSize - mascotBehindTitle : 0));

    const storeAreaHeight = (event: LayoutChangeEvent) => setAreaHeight(event.nativeEvent.layout.height);
    const storeBlockHeight = (event: LayoutChangeEvent) => setBlockHeight(event.nativeEvent.layout.height);
    const storeBelowWindowHeight = (event: LayoutChangeEvent) => setBelowWindowHeight(event.nativeEvent.layout.height);

    const scrollToBelowWindow = () => {
        if (belowWindowHeight > 0) scrollViewRef.current?.scrollToEnd({ animated: true });
    };

    return (
        <PaintedBackground source={ART[background]}>
            <View ref={stageRef} collapsable={false} className="flex-1" onLayout={onStageLayout}>
                <PlayerStatusHeaderFrame>{statusBar}</PlayerStatusHeaderFrame>

                <ScrollView
                    ref={scrollViewRef}
                    className="flex-1"
                    contentContainerStyle={{
                        flexGrow: 1,
                        justifyContent: "flex-end",
                        alignItems: "center",
                        paddingHorizontal: 16,
                        paddingTop: AREA_PADDING_TOP,
                        paddingBottom: AREA_PADDING_BOTTOM + spareHeight / 2,
                    }}
                    showsVerticalScrollIndicator={false}
                    onLayout={storeAreaHeight}
                    onContentSizeChange={scrollToBelowWindow}
                >
                    {hasMascot ? (
                        <View style={{ marginTop: hatRoom, marginBottom: -mascotBehindTitle }}>
                            <BreathingMascot pose={mascotPose} size={fittingMascotSize} />
                        </View>
                    ) : null}

                    <View
                        className="w-full"
                        style={{ maxWidth: MAX_WINDOW_WIDTH, opacity: isMeasured ? 1 : 0 }}
                        onLayout={storeBlockHeight}
                    >
                        <View
                            className="z-10"
                            style={{ marginBottom: -Math.round(largestTitleSize * TITLE_OVER_WINDOW_RATIO) }}
                        >
                            <ArchedTitle title={title} largestFontSize={largestTitleSize} />
                        </View>
                        <WoodenFrame
                            paperStyle={{
                                alignItems: "center",
                                gap: 12,
                                paddingTop: Math.round(largestTitleSize * WINDOW_PADDING_TOP_RATIO),
                                paddingHorizontal: 8,
                                paddingBottom: 16,
                            }}
                        >
                            {children}
                        </WoodenFrame>
                    </View>

                    {belowWindow ? (
                        <View
                            className="w-full gap-5"
                            style={{
                                maxWidth: MAX_WINDOW_WIDTH,
                                marginTop: belowWindowHeight > 0 ? BELOW_WINDOW_GAP : 0,
                            }}
                            onLayout={storeBelowWindowHeight}
                        >
                            {belowWindow}
                        </View>
                    ) : null}
                </ScrollView>

                <ActionShelf>{shelf}</ActionShelf>

                {overlay}
            </View>
        </PaintedBackground>
    );
};
