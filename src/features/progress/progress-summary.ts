import { formatShortDate } from "@/shared/utils";

import { GAME_CATALOG, GAME_ORDER } from "@/features/games/shared";

import {
    type IReportPeriods,
    TREND_LABELS,
    getTrend,
    summarizeGamePeriod,
    summarizeOverallPeriod,
} from "./progress-metrics";

interface IBuildProgressSummaryOptions {
    history: TProgressHistory;
    gameLevels: TGameLevels | undefined;
    periods: IReportPeriods;
    today: Date;
}

const describeGame = (
    gameId: TGameId,
    history: TProgressHistory,
    periods: IReportPeriods,
    gameLevels: TGameLevels | undefined,
): string => {
    const game = GAME_CATALOG[gameId];
    const currentWeek = summarizeGamePeriod(history, gameId, periods.currentWeekDateKeys);
    const previousWeek = summarizeGamePeriod(history, gameId, periods.previousWeekDateKeys);

    if (currentWeek.bestCorrectMeasure === null) return `${game.title}: sem treino nos últimos 7 dias.`;

    const trend = getTrend(currentWeek.bestCorrectMeasure, previousWeek.bestCorrectMeasure);
    const comparison =
        previousWeek.bestCorrectMeasure === null || trend === null
            ? ""
            : ` (7 dias anteriores: ${game.formatMeasure(previousWeek.bestCorrectMeasure)}, ${TREND_LABELS[trend].toLowerCase()})`;
    const levelText = gameLevels ? ` Nível atual: ${gameLevels[gameId].level}.` : "";

    return `${game.title}: ${game.progressMetricTitle.toLowerCase()}, ${game.formatMeasure(currentWeek.bestCorrectMeasure)}${comparison}. ${currentWeek.rounds} rodadas, ${currentWeek.accuracyPercent}% com acerto.${levelText}`;
};

/**
 * Builds a plain text report of the last two weeks, ready to send to a
 * doctor or therapist through any messaging app.
 */
export const buildProgressSummary = ({ history, gameLevels, periods, today }: IBuildProgressSummaryOptions): string => {
    const overall = summarizeOverallPeriod(history, periods.currentWeekDateKeys);

    return [
        `Treino de memória, resumo de ${formatShortDate(today)}/${today.getFullYear()}`,
        `Últimos 7 dias: treinou em ${overall.daysPlayed} dias, ${overall.minutesPlayed} minutos no total, treino completo em ${overall.completedSessions} dias.`,
        ...GAME_ORDER.map((gameId) => describeGame(gameId, history, periods, gameLevels)),
        "Observação: os números vêm de jogos de memória feitos em casa e não substituem uma avaliação profissional.",
    ].join("\n\n");
};
