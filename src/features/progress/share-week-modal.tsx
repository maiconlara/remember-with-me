import { useRef } from "react";

import { type HostInstance, Text, View } from "react-native";

import { useMutation } from "@tanstack/react-query";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen, useGetGameScreenSize, useGetTodayKey } from "@/shared/hooks";
import { fromDateKey } from "@/shared/utils";

import { useGetProgressHistory } from "@/services";

import { countDaysPlayed, getReportPeriods } from "./progress-metrics";
import { SHARE_CARD_ASPECT_RATIO, ShareCard } from "./share-card";
import { shareProgressImage } from "./share-progress-image";

const MAX_PREVIEW_WIDTH = 270;
const MIN_PREVIEW_WIDTH = 153;
const PREVIEW_WIDTH_STEP = 9;
const WINDOW_WIDTH_AROUND_PREVIEW = 110;
const WINDOW_HEIGHT_AROUND_PREVIEW = 350;

/**
 * Window with the week as a picture in the size of the Stories and of the
 * Status, and the button that sends it to the family.
 */
export const ShareWeekModal = () => {
    const closeShareWeek = useCloseModalScreen();
    const shareCardRef = useRef<HostInstance>(null);
    const { width: screenWidth, height: screenHeight } = useGetGameScreenSize();
    const { data: history = {} } = useGetProgressHistory();
    const todayKey = useGetTodayKey();
    const { currentWeekDateKeys } = getReportPeriods(fromDateKey(todayKey));

    const shareImage = useMutation({
        mutationFn: () => {
            if (!shareCardRef.current) throw new Error("The share card is not rendered.");
            return shareProgressImage(shareCardRef.current);
        },
    });

    const largestPreviewWidth = Math.min(
        MAX_PREVIEW_WIDTH,
        screenWidth - WINDOW_WIDTH_AROUND_PREVIEW,
        Math.max(MIN_PREVIEW_WIDTH, (screenHeight - WINDOW_HEIGHT_AROUND_PREVIEW) * SHARE_CARD_ASPECT_RATIO),
    );
    const previewWidth = Math.floor(largestPreviewWidth / PREVIEW_WIDTH_STEP) * PREVIEW_WIDTH_STEP;

    const getMessage = () => {
        if (shareImage.isError) return "Não deu para enviar agora. Tente de novo.";
        if (shareImage.data === "downloaded") return "A imagem foi salva no computador.";
        return "Mande esta imagem para a família ou poste onde quiser.";
    };

    return (
        <GameModal title="Minha semana" onClose={closeShareWeek} closeLabel="Fechar">
            <View
                className="self-center overflow-hidden rounded-[20px] border-[3px] border-outline"
                accessible
                accessibilityLabel="Prévia da imagem da sua semana"
            >
                <ShareCard
                    ref={shareCardRef}
                    width={previewWidth}
                    history={history}
                    weekDateKeys={currentWeekDateKeys}
                    daysPlayed={countDaysPlayed(history, currentWeekDateKeys)}
                />
            </View>

            <Text className="text-center font-medium text-lg leading-6 text-outline">{getMessage()}</Text>

            <Button onPress={() => shareImage.mutate()} isDisabled={shareImage.isPending} testID="share-progress-image">
                {shareImage.isPending ? "Preparando..." : "Enviar"}
            </Button>
        </GameModal>
    );
};
