import { Text, View } from "react-native";

import { PressableDepth } from "@/shared/components";
import { BUTTON_DEPTH } from "@/shared/components/ui";
import { cn } from "@/shared/utils";

import { GoogleLogo } from "./google-logo";

interface IGoogleSignInButtonProps {
    onPress: () => void;
    isLoading: boolean;
    testID?: string;
}

const BUTTON_HEIGHT = 64;
const LOGO_SIZE = 28;
const SIGN_IN_LABEL = "Continuar com o Google";

/**
 * Raised white button with the Google "G", in the cartoon style of the other
 * buttons. The label is one of the texts the Google branding guidelines allow.
 */
export const GoogleSignInButton = ({ onPress, isLoading, testID }: IGoogleSignInButtonProps) => (
    <View className={cn("w-full", isLoading && "opacity-50")}>
        <PressableDepth
            onPress={onPress}
            isDisabled={isLoading}
            hasTapFeedback
            accessibilityLabel={SIGN_IN_LABEL}
            radius={BUTTON_HEIGHT / 2}
            depth={BUTTON_DEPTH}
            faceClassName="flex-row items-center justify-center gap-3 border-[3px] border-outline bg-white px-5"
            faceStyle={{ height: BUTTON_HEIGHT }}
            edgeClassName="border-[3px] border-outline bg-[#D9D2C5]"
            testID={testID}
        >
            <GoogleLogo size={LOGO_SIZE} />
            <Text
                className="shrink font-display text-[22px] text-outline"
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.7}
            >
                {isLoading ? "Entrando..." : SIGN_IN_LABEL}
            </Text>
        </PressableDepth>
    </View>
);
