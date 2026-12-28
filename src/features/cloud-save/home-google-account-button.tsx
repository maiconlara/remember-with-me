import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ArtPicture, PressableDepth } from "@/shared/components";

import { useGetCloudAccount } from "@/services";

import { GoogleLogo } from "./google-logo";

const BUTTON_HEIGHT = 44;
const BUTTON_DEPTH = 4;
const LOGO_SIZE = 22;
const CLOUD_SIZE = 32;
const LABEL_MAX_FONT_SCALE = 1.2;

/**
 * White button of the home that opens the window of the Google account. It asks
 * a signed-out player to sign in, and tells a signed-in one that the account is
 * connected. Nothing shows until the game knows which one it is.
 */
export const HomeGoogleAccountButton = () => {
    const router = useRouter();
    const { data: cloudAccount } = useGetCloudAccount();

    if (cloudAccount === undefined) return null;

    const label = cloudAccount ? "Conta conectada" : "Entrar com o Google";

    return (
        <PressableDepth
            onPress={() => router.push("/google-account")}
            hasTapFeedback
            accessibilityLabel={label}
            radius={BUTTON_HEIGHT / 2}
            depth={BUTTON_DEPTH}
            faceClassName="flex-row items-center gap-2 border-[3px] border-outline bg-white pl-2.5 pr-3.5"
            faceStyle={{ height: BUTTON_HEIGHT }}
            edgeClassName="border-[3px] border-outline bg-[#D9D2C5]"
            testID="home-google-account"
        >
            {cloudAccount ? (
                <View className="-ml-1">
                    <ArtPicture artName="cloudIcon" size={CLOUD_SIZE} />
                </View>
            ) : (
                <GoogleLogo size={LOGO_SIZE} />
            )}
            <Text
                className="font-display text-base leading-5 text-outline"
                maxFontSizeMultiplier={LABEL_MAX_FONT_SCALE}
            >
                {label}
            </Text>
        </PressableDepth>
    );
};
