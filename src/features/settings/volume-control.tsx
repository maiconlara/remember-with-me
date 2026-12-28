import { Text, View } from "react-native";

import type { TArtName } from "@/shared/art";
import { ArtPicture, SectionLabel, WindowCard } from "@/shared/components";
import { Slider } from "@/shared/components/ui";

interface IVolumeControlProps {
    icon: TArtName;
    label: string;
    silentLabel: string;
    sliderAccessibilityLabel: string;
    volume: number;
    onPreviewVolume: (volume: number) => void;
    onSaveVolume: (volume: number) => void;
    testIDPrefix: string;
}

const ICON_SIZE = 38;

/**
 * Volume slider under the picture and the name of the sound. The sound changes
 * while the finger drags, and the new volume is saved when the finger lifts.
 *
 * @param silentLabel - Shown beside the name when the volume is at zero, such as "Sem música".
 * @param testIDPrefix - Start of the test ids of the silent text and the slider.
 */
export const VolumeControl = ({
    icon,
    label,
    silentLabel,
    sliderAccessibilityLabel,
    volume,
    onPreviewVolume,
    onSaveVolume,
    testIDPrefix,
}: IVolumeControlProps) => {
    const isSilent = volume === 0;

    return (
        <WindowCard className="pb-1">
            <View className="flex-row items-center gap-3">
                <ArtPicture artName={icon} size={ICON_SIZE} />
                <SectionLabel className="flex-1">{label}</SectionLabel>
                {isSilent ? (
                    <Text className="font-medium text-base text-outline" testID={`${testIDPrefix}-description`}>
                        {silentLabel}
                    </Text>
                ) : null}
            </View>

            <Slider
                value={volume}
                onChange={onPreviewVolume}
                onChangeEnd={onSaveVolume}
                accessibilityLabel={sliderAccessibilityLabel}
                accessibilityValueText={isSilent ? silentLabel : `${Math.round(volume * 100)} por cento`}
                testID={`${testIDPrefix}-slider`}
            />
        </WindowCard>
    );
};
