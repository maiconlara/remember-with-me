import { Text, View } from "react-native";

import { shadows } from "@/shared/utils";

import { FACE_PHOTOS } from "./face-photos";
import { PersonPhoto } from "./person-photo";

const SAMPLE_NAME = "Helena";
const SIDE_PHOTO_SIZE = 84;
const CENTER_PHOTO_SIZE = 112;

export const NamesHero = () => (
    <View className="items-center">
        <View className="flex-row items-center">
            <View
                className="rounded-[18px] border-4 border-white bg-white"
                style={[shadows.card, { marginRight: -14, transform: [{ rotate: "-8deg" }] }]}
            >
                <PersonPhoto photo={FACE_PHOTOS.male[0]} size={SIDE_PHOTO_SIZE} />
            </View>

            <View className="z-10 rounded-[22px] border-4 border-white bg-white" style={shadows.card}>
                <PersonPhoto photo={FACE_PHOTOS.female[2]} size={CENTER_PHOTO_SIZE} />
            </View>

            <View
                className="rounded-[18px] border-4 border-white bg-white"
                style={[shadows.card, { marginLeft: -14, transform: [{ rotate: "8deg" }] }]}
            >
                <PersonPhoto photo={FACE_PHOTOS.female[0]} size={SIDE_PHOTO_SIZE} />
            </View>
        </View>

        <View className="z-20 -mt-4 rounded-full bg-surface px-5 py-2" style={shadows.card}>
            <Text className="font-bold text-lg text-ink">{SAMPLE_NAME}</Text>
        </View>
    </View>
);
