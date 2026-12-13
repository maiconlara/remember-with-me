import { Text, View } from "react-native";

import { Illustration } from "@/shared/illustrations";
import { shadows, tabularNums } from "@/shared/utils";

const SAMPLE_NUMBER = "98765-4321";

export const PhoneHero = () => (
    <View className="items-center">
        <Illustration name="telephone" size={112} />
        <View className="-mt-2 rounded-full bg-surface px-5 py-2.5" style={shadows.card}>
            <Text className="font-display text-2xl tracking-[1px] text-ink" style={tabularNums}>
                {SAMPLE_NUMBER}
            </Text>
        </View>
    </View>
);
