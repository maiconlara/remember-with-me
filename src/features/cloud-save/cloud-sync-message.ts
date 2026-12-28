import type { ICloudSyncStatus } from "@/lib";

import { toDateKey } from "@/shared/utils";

const padTwoDigits = (value: number) => String(value).padStart(2, "0");

const formatSavedMoment = (savedAt: Date, todayKey: string): string => {
    const time = `${padTwoDigits(savedAt.getHours())}:${padTwoDigits(savedAt.getMinutes())}`;
    if (toDateKey(savedAt) === todayKey) return `hoje às ${time}`;
    return `em ${padTwoDigits(savedAt.getDate())}/${padTwoDigits(savedAt.getMonth() + 1)} às ${time}`;
};

/**
 * Sentence about the cloud copy shown under the account, such as
 * "Guardado hoje às 14:32".
 *
 * @param todayKey - Key of the current day, injected to keep the function deterministic.
 * @returns `null` before the first sync since the app opened.
 */
export const describeCloudSync = (syncStatus: ICloudSyncStatus, todayKey: string): string | null => {
    if (syncStatus.state === "syncing") return "Guardando seu progresso...";
    if (syncStatus.state === "waiting-for-internet") {
        return "Sem internet agora. Seu progresso é guardado quando a internet voltar.";
    }
    if (syncStatus.lastSavedAt === null) return null;
    return `Guardado ${formatSavedMoment(new Date(syncStatus.lastSavedAt), todayKey)}.`;
};
