import { useState } from "react";

import { Share, Text, View } from "react-native";

import { Share2 } from "lucide-react-native";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { shadows } from "@/shared/utils";

import type { IReportPeriods } from "./progress-metrics";
import { buildProgressSummary } from "./progress-summary";

interface IShareReportCardProps {
    history: TProgressHistory;
    gameLevels: TGameLevels | undefined;
    periods: IReportPeriods;
}

export const ShareReportCard = ({ history, gameLevels, periods }: IShareReportCardProps) => {
    const [visibleSummary, setVisibleSummary] = useState<string | null>(null);

    const shareSummary = async () => {
        const summary = buildProgressSummary({ history, gameLevels, periods, today: new Date() });

        try {
            await Share.share({ message: summary });
        } catch (_) {
            setVisibleSummary(summary);
        }
    };

    return (
        <View className="gap-3 rounded-2xl bg-surface p-5" style={shadows.card}>
            <SectionLabel>Resumo para o médico</SectionLabel>
            <Text className="font-sans text-[15px] leading-5 text-ink-soft">
                Um texto com os números das duas últimas semanas, pronto para mandar por WhatsApp ou e-mail.
            </Text>

            <Button variant="outline" iconLeft={{ icon: Share2 }} onPress={shareSummary}>
                Compartilhar resumo
            </Button>

            {visibleSummary ? (
                <View className="rounded-xl bg-background p-4">
                    <Text selectable className="font-sans text-[15px] leading-6 text-ink">
                        {visibleSummary}
                    </Text>
                </View>
            ) : null}
        </View>
    );
};
