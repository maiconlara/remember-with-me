import { useRef } from "react";

import { type HostInstance, Text, View } from "react-native";

import { useMutation } from "@tanstack/react-query";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useContentWidth } from "@/shared/hooks";
import { shadows } from "@/shared/utils";

import { type IReportPeriods, summarizeOverallPeriod } from "./progress-metrics";
import { ShareCard } from "./share-card";
import type { TShareImageResult } from "./share-image-format";
import { shareProgressImage } from "./share-progress-image";

interface IShareProgressCardProps {
    history: TProgressHistory;
    periods: IReportPeriods;
}

const MAX_PREVIEW_WIDTH = 270;
const SECTION_PADDING = 46;
const PREVIEW_WIDTH_STEP = 9;

const RESULT_MESSAGES: Partial<Record<TShareImageResult, string>> = {
    downloaded: "A imagem foi salva no computador. É só postar!",
};

/**
 * Shows the week as a ready-to-post picture and shares it as a PNG.
 */
export const ShareProgressCard = ({ history, periods }: IShareProgressCardProps) => {
    const shareCardRef = useRef<HostInstance>(null);
    const contentWidth = useContentWidth();
    const { daysPlayed } = summarizeOverallPeriod(history, periods.currentWeekDateKeys);

    const shareImage = useMutation({
        mutationFn: () => {
            if (!shareCardRef.current) throw new Error("The share card is not rendered.");
            return shareProgressImage(shareCardRef.current);
        },
    });

    const previewWidth =
        Math.floor(Math.min(contentWidth - SECTION_PADDING, MAX_PREVIEW_WIDTH) / PREVIEW_WIDTH_STEP) *
        PREVIEW_WIDTH_STEP;
    const resultMessage = shareImage.data ? RESULT_MESSAGES[shareImage.data] : undefined;

    return (
        <View className="gap-4 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5" style={shadows.card}>
            <View className="gap-1">
                <SectionLabel>Mostre sua semana</SectionLabel>
                <Text className="font-medium text-base leading-[22px] text-ink-soft">
                    Uma imagem no tamanho dos Stories e do Status, pronta para postar no Instagram, no WhatsApp ou no
                    Facebook.
                </Text>
            </View>

            <View
                className="self-center overflow-hidden rounded-[20px] border-[3px] border-outline"
                accessibilityLabel="Prévia da imagem para compartilhar"
            >
                <ShareCard
                    ref={shareCardRef}
                    width={previewWidth}
                    history={history}
                    weekDateKeys={periods.currentWeekDateKeys}
                    daysPlayed={daysPlayed}
                />
            </View>

            <Button onPress={() => shareImage.mutate()} isDisabled={shareImage.isPending} testID="share-progress-image">
                {shareImage.isPending ? "Preparando a imagem" : "Compartilhar imagem"}
            </Button>

            {resultMessage ? (
                <Text className="text-center font-semibold text-base leading-[22px] text-green-400">
                    {resultMessage}
                </Text>
            ) : null}

            {shareImage.isError ? (
                <Text className="text-center font-semibold text-base leading-[22px] text-red-400">
                    Não deu para compartilhar agora. Tente de novo.
                </Text>
            ) : null}
        </View>
    );
};
