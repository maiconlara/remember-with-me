import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";
import { Button } from "@/shared/components/ui";

const MASCOT_SIZE = 160;

export default function NotFoundScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 items-center justify-center bg-background px-6">
            <View className="w-full max-w-[480px] items-center gap-6">
                <BundledImage
                    source={ART.mascotEncouraging}
                    style={{ width: MASCOT_SIZE, height: MASCOT_SIZE }}
                    contentFit="contain"
                    accessible={false}
                />
                <Text className="text-center font-display text-[30px] text-outline">Esta tela não existe</Text>
                <Button onPress={() => router.replace("/")}>Voltar ao início</Button>
            </View>
        </View>
    );
}
