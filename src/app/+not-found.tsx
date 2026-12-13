import { Text, View } from "react-native";

import { useRouter } from "expo-router";

import { House, MapPinOff } from "lucide-react-native";

import { RingedIcon } from "@/shared/components";
import { Button } from "@/shared/components/ui";

export default function NotFoundScreen() {
    const router = useRouter();

    return (
        <View className="flex-1 items-center justify-center bg-background px-6">
            <View className="w-full max-w-[480px] items-center gap-6">
                <RingedIcon icon={MapPinOff} />
                <Text className="text-center font-display text-[28px] tracking-[-0.5px] text-ink">
                    Esta tela não existe
                </Text>
                <Button iconLeft={{ icon: House }} onPress={() => router.replace("/")}>
                    Voltar ao início
                </Button>
            </View>
        </View>
    );
}
