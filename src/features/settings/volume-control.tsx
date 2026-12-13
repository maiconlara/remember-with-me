import { Text, View } from "react-native";

import { type LucideIcon, Volume, Volume2 } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { Slider } from "@/shared/components/ui";
import { colors } from "@/shared/utils";

interface IVolumeControlProps {
    icon: LucideIcon;
    label: string;
    silentLabel: string;
    sliderAccessibilityLabel: string;
    volume: number;
    onPreviewVolume: (volume: number) => void;
    onSaveVolume: (volume: number) => void;
    testIDPrefix: string;
}

const VOLUME_ICON_SIZE = 26;

const getVolumePercent = (volume: number) => Math.round(volume * 100);

/**
 * Volume slider between a quiet and a loud speaker, with the volume written
 * above it. The sound changes while the finger drags, and the new volume is
 * saved when the finger lifts.
 *
 * @param silentLabel - Shown instead of the percentage at 0, such as "Sem música".
 * @param testIDPrefix - Start of the test ids of the volume text and the slider.
 */
export const VolumeControl = ({
    icon: Icon,
    label,
    silentLabel,
    sliderAccessibilityLabel,
    volume,
    onPreviewVolume,
    onSaveVolume,
    testIDPrefix,
}: IVolumeControlProps) => {
    const isSilent = volume === 0;
    const volumePercent = getVolumePercent(volume);

    return (
        <View className="gap-1 rounded-[22px] border-2 border-[#EAD7B7] bg-white/70 px-4 pb-1 pt-4">
            <View className="flex-row items-center gap-2">
                <Icon size={22} color={colors.outline} strokeWidth={2.6} />
                <SectionLabel className="flex-1">{label}</SectionLabel>
                <Text className="font-rounded text-xl text-jade-deep" testID={`${testIDPrefix}-description`}>
                    {isSilent ? silentLabel : `${volumePercent}%`}
                </Text>
            </View>

            <View className="flex-row items-center gap-2">
                <Volume size={VOLUME_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
                <View className="flex-1">
                    <Slider
                        value={volume}
                        onChange={onPreviewVolume}
                        onChangeEnd={onSaveVolume}
                        accessibilityLabel={sliderAccessibilityLabel}
                        accessibilityValueText={isSilent ? silentLabel : `${volumePercent} por cento`}
                        testID={`${testIDPrefix}-slider`}
                    />
                </View>
                <Volume2 size={VOLUME_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
            </View>
        </View>
    );
};
