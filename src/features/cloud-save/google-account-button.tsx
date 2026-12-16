import { Pressable, View } from "react-native";

import { Check } from "lucide-react-native";

import { isCloudSaveAvailable, playTapFeedback } from "@/lib";

import { PressableDepth } from "@/shared/components";
import { BUTTON_DEPTH } from "@/shared/components/ui";

import { useGetCloudAccount } from "@/services";

import { GoogleLogo } from "./google-logo";
import { THOUGHT_BUBBLE_HEIGHT, THOUGHT_BUBBLE_WIDTH, ThoughtBubble } from "./thought-bubble";

interface IGoogleAccountButtonProps {
    size: number;
    onPress: () => void;
}

const LOGO_SIZE_RATIO = 0.5;
const CHECK_BADGE_SIZE = 28;
const CHECK_ICON_SIZE = 16;
const BUBBLE_LEFT_RATIO = 0.7;
const BUBBLE_OVERLAP = 12;

const ConnectedBadge = () => (
    <View
        pointerEvents="none"
        className="absolute -right-1.5 bottom-0 items-center justify-center rounded-full border-[3px] border-outline bg-leaf"
        style={{ width: CHECK_BADGE_SIZE, height: CHECK_BADGE_SIZE }}
    >
        <Check size={CHECK_ICON_SIZE} color="#FFFFFF" strokeWidth={4} />
    </View>
);

/**
 * Round button with the Google "G" on the home. Signed out, a thought bubble
 * rising from it says "Entrar"; signed in, the button carries a green check
 * mark. The button stays in the same place in both cases. Hidden where the
 * cloud copy is not available: on the web and in Expo Go.
 */
export const GoogleAccountButton = ({ size, onPress }: IGoogleAccountButtonProps) => {
    const { data: cloudAccount } = useGetCloudAccount();

    if (!isCloudSaveAvailable() || cloudAccount === undefined) return null;

    const isSignedIn = cloudAccount !== null;
    const bubbleLeft = Math.round(size * BUBBLE_LEFT_RATIO);
    const bubbleRise = THOUGHT_BUBBLE_HEIGHT - BUBBLE_OVERLAP;

    return (
        <View
            pointerEvents="box-none"
            className="items-start justify-end"
            style={{ width: bubbleLeft + THOUGHT_BUBBLE_WIDTH, height: size + BUTTON_DEPTH + bubbleRise }}
        >
            <View>
                <PressableDepth
                    onPress={onPress}
                    hasTapFeedback
                    accessibilityLabel={isSignedIn ? "Ver a conta Google conectada" : "Entrar com o Google"}
                    radius={size / 2}
                    depth={BUTTON_DEPTH}
                    faceClassName="items-center justify-center border-[3px] border-outline bg-white"
                    faceStyle={{ width: size, height: size }}
                    edgeClassName="border-[3px] border-outline bg-[#D9D2C5]"
                    testID="home-google-account"
                >
                    <GoogleLogo size={Math.round(size * LOGO_SIZE_RATIO)} />
                </PressableDepth>
                {isSignedIn ? <ConnectedBadge /> : null}
            </View>

            {isSignedIn ? null : (
                <Pressable
                    onPress={onPress}
                    onPressIn={playTapFeedback}
                    importantForAccessibility="no-hide-descendants"
                    accessibilityElementsHidden
                    className="absolute top-0"
                    style={{ left: bubbleLeft }}
                    testID="home-google-account-bubble"
                >
                    <ThoughtBubble>Entrar</ThoughtBubble>
                </Pressable>
            )}
        </View>
    );
};
