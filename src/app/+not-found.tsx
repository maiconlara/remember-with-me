import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ART } from "@/shared/art";
import { ActionShelf, HangingSign, NoticeBoard, PaintedBackground } from "@/shared/components";
import { Button } from "@/shared/components/ui";

import { BreathingMascot, useGetHatRoomRatio } from "@/features/mascot";

const SIGN_TOP_GAP = 12;
const MASCOT_SIZE = 260;

export default function NotFoundScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const hatRoom = MASCOT_SIZE * useGetHatRoomRatio("encouraging");
    const signTop = insets.top + SIGN_TOP_GAP;

    return (
        <PaintedBackground source={ART.scenePark}>
            <View className="w-full max-w-[420px] flex-row self-center px-16" style={{ paddingTop: signTop }}>
                <HangingSign title="Caminho errado" ropeLength={signTop} />
            </View>

            <View className="w-full max-w-[420px] flex-1 items-center justify-center gap-3 self-center px-6">
                <View style={{ marginTop: hatRoom }}>
                    <BreathingMascot pose="encouraging" size={MASCOT_SIZE} />
                </View>
                <View className="w-full">
                    <NoticeBoard>
                        <Text className="text-center font-semibold text-xl leading-7 text-outline">
                            Esta página não existe, mas eu levo você de volta.
                        </Text>
                    </NoticeBoard>
                </View>
            </View>

            <ActionShelf>
                <Button onPress={() => router.replace("/")}>Voltar ao início</Button>
            </ActionShelf>
        </PaintedBackground>
    );
}
