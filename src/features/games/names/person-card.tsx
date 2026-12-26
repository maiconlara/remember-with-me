import { Text, View } from "react-native";

import { useFontScale } from "@/shared/hooks";
import { getFittingFontSize, shadows } from "@/shared/utils";

import type { INamesPerson } from "./names-round";
import { PersonPhoto } from "./person-photo";

interface IPersonCardProps {
    person: INamesPerson;
    width: number;
}

const CARD_PADDING = 12;
const NAME_FONT_SIZE = 22;
const NAME_LETTER_SPACING = -0.3;

/**
 * Photo and name of a person to memorize. A long name gets a little smaller
 * instead of being cut.
 */
export const PersonCard = ({ person, width }: IPersonCardProps) => {
    const fontScale = useFontScale();
    const nameFontSize = getFittingFontSize({
        text: person.name,
        font: "bold",
        availableWidth: width - CARD_PADDING * 2,
        largestFontSize: NAME_FONT_SIZE,
        fontScale,
        letterSpacing: NAME_LETTER_SPACING,
    });

    return (
        <View className="items-center gap-2 rounded-2xl bg-surface p-3 pb-4" style={[{ width }, shadows.card]}>
            <PersonPhoto photo={person.photo} size={width - CARD_PADDING * 2} />
            <Text
                className="font-bold text-ink"
                style={{ fontSize: nameFontSize, letterSpacing: NAME_LETTER_SPACING }}
                numberOfLines={1}
            >
                {person.name}
            </Text>
        </View>
    );
};
