import { Text, View } from "react-native";

import { shadows } from "@/shared/utils";

import type { INamesPerson } from "./names-round";
import { PersonPhoto } from "./person-photo";

interface IPersonCardProps {
    person: INamesPerson;
    width: number;
}

const CARD_PADDING = 12;

export const PersonCard = ({ person, width }: IPersonCardProps) => (
    <View className="items-center gap-2 rounded-2xl bg-surface p-3 pb-4" style={[{ width }, shadows.card]}>
        <PersonPhoto photo={person.photo} size={width - CARD_PADDING * 2} />
        <Text className="font-bold text-[22px] tracking-[-0.3px] text-ink" numberOfLines={1}>
            {person.name}
        </Text>
    </View>
);
