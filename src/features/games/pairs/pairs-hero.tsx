import { Text, View } from "react-native";

import { Illustration } from "@/shared/illustrations";
import { shadows } from "@/shared/utils";

const SIDE_CARD = { width: 84, height: 104 };
const CENTER_CARD = { width: 96, height: 118 };

export const PairsHero = () => (
    <View className="flex-row items-center">
        <View
            className="items-center justify-center rounded-2xl bg-primary-500 p-1.5"
            style={[SIDE_CARD, shadows.card, { marginRight: -10, transform: [{ rotate: "-10deg" }] }]}
        >
            <View className="h-full w-full items-center justify-center rounded-xl border-2 border-white/20">
                <Text className="font-display text-[30px] text-white/80">?</Text>
            </View>
        </View>

        <View
            className="z-10 items-center justify-center rounded-2xl border-2 border-green-300 bg-green-200"
            style={[CENTER_CARD, shadows.card]}
        >
            <Illustration name="cat" size={64} />
        </View>

        <View
            className="items-center justify-center rounded-2xl border-2 border-green-300 bg-green-200"
            style={[SIDE_CARD, shadows.card, { marginLeft: -10, transform: [{ rotate: "10deg" }] }]}
        >
            <Illustration name="cat" size={56} />
        </View>
    </View>
);
