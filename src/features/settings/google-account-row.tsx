import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ChevronRight } from "lucide-react-native";

import { ArtPicture, PressableScale, SectionLabel, WindowCard } from "@/shared/components";
import { colors } from "@/shared/utils";

import { useGetCloudAccount } from "@/services";

const ICON_SIZE = 38;

/**
 * Row of the settings that opens the window of the Google account, saying
 * whether the progress is already saved there.
 */
export const GoogleAccountRow = () => {
    const router = useRouter();
    const { data: cloudAccount } = useGetCloudAccount();
    const description = cloudAccount ? "progresso guardado" : "guardar o progresso";

    return (
        <PressableScale
            onPress={() => router.replace("/google-account")}
            hasTapFeedback
            accessibilityLabel={`Conta Google, ${description}`}
            testID="settings-google-account"
        >
            <WindowCard className="flex-row items-center gap-3">
                <ArtPicture artName="cloudIcon" size={ICON_SIZE} />
                <View className="flex-1">
                    <SectionLabel>Conta Google</SectionLabel>
                    <Text className="font-medium text-base leading-5 text-outline">{description}</Text>
                </View>
                <ChevronRight size={26} color={colors.outline} strokeWidth={3.4} />
            </WindowCard>
        </PressableScale>
    );
};
