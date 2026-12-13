import { Text, View } from "react-native";

import { Music, Volume, Volume2 } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { Slider } from "@/shared/components/ui";
import { colors } from "@/shared/utils";

interface IMusicVolumeControlProps {
    musicVolume: number;
    onPreviewMusicVolume: (musicVolume: number) => void;
    onSaveMusicVolume: (musicVolume: number) => void;
}

const VOLUME_ICON_SIZE = 26;

const getMusicVolumePercent = (musicVolume: number) => Math.round(musicVolume * 100);

/**
 * Music volume slider between a quiet and a loud speaker, with the volume
 * written above it. The music changes while the finger drags, and the new
 * volume is saved when the finger lifts.
 */
export const MusicVolumeControl = ({
    musicVolume,
    onPreviewMusicVolume,
    onSaveMusicVolume,
}: IMusicVolumeControlProps) => {
    const isMusicOff = musicVolume === 0;
    const musicVolumePercent = getMusicVolumePercent(musicVolume);

    return (
        <View className="gap-1 rounded-[22px] border-2 border-[#EAD7B7] bg-white/70 px-4 pb-1 pt-4">
            <View className="flex-row items-center gap-2">
                <Music size={22} color={colors.outline} strokeWidth={2.6} />
                <SectionLabel className="flex-1">Música</SectionLabel>
                <Text className="font-rounded text-xl text-jade-deep" testID="music-volume-description">
                    {isMusicOff ? "Sem música" : `${musicVolumePercent}%`}
                </Text>
            </View>

            <View className="flex-row items-center gap-2">
                <Volume size={VOLUME_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
                <View className="flex-1">
                    <Slider
                        value={musicVolume}
                        onChange={onPreviewMusicVolume}
                        onChangeEnd={onSaveMusicVolume}
                        accessibilityLabel="Volume da música"
                        accessibilityValueText={isMusicOff ? "Sem música" : `${musicVolumePercent} por cento`}
                        testID="music-volume-slider"
                    />
                </View>
                <Volume2 size={VOLUME_ICON_SIZE} color={colors.outline} strokeWidth={2.4} />
            </View>
        </View>
    );
};
