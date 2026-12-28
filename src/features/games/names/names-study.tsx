import { View } from "react-native";

import { useContentWidth } from "@/shared/hooks";

import { MascotSpeech } from "@/features/mascot";

import { HangingPortrait } from "./hanging-portrait";
import type { INamesPerson } from "./names-round";
import { PEOPLE_COLUMN_GAP, PEOPLE_ROW_GAP, getPeopleGridLayout } from "./people-grid-layout";

interface INamesStudyProps {
    people: INamesPerson[];
    availableHeight: number;
}

const SPEECH_HEIGHT = 92;
const SPEECH_TO_WALL_GAP = 10;

/**
 * Wall with the portrait and the name of everyone to memorize.
 */
export const NamesStudy = ({ people, availableHeight }: INamesStudyProps) => {
    const contentWidth = useContentWidth();
    const { columns, portraitWidth } = getPeopleGridLayout({
        peopleCount: people.length,
        availableWidth: contentWidth,
        availableHeight: availableHeight - SPEECH_HEIGHT - SPEECH_TO_WALL_GAP,
    });

    return (
        <View className="flex-1 justify-center" style={{ gap: SPEECH_TO_WALL_GAP }}>
            <MascotSpeech>Sem pressa. Olhe cada rosto e o nome dele.</MascotSpeech>

            <View
                className="flex-row flex-wrap justify-center self-center"
                style={{
                    width: columns * portraitWidth + PEOPLE_COLUMN_GAP * (columns - 1),
                    columnGap: PEOPLE_COLUMN_GAP,
                    rowGap: PEOPLE_ROW_GAP,
                }}
            >
                {people.map(({ id, name, photo }) => (
                    <HangingPortrait
                        key={id}
                        photo={photo}
                        width={portraitWidth}
                        plateText={name}
                        plateWidthRatio={0.88}
                        largestPlateFontSize={22}
                    />
                ))}
            </View>
        </View>
    );
};
