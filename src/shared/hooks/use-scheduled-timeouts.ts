import { useCallback, useRef } from "react";

import { useFocusEffect } from "expo-router";

/**
 * Schedules timeouts that are all cancelled when the screen loses focus or
 * unmounts, so a game never updates after the player left it.
 *
 * @returns `scheduleTimeout` to run a callback later and `clearScheduledTimeouts`
 *          to cancel everything pending.
 */
export const useScheduledTimeouts = () => {
    const pendingTimeoutIdsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

    const clearScheduledTimeouts = useCallback(() => {
        pendingTimeoutIdsRef.current.forEach(clearTimeout);
        pendingTimeoutIdsRef.current = [];
    }, []);

    const scheduleTimeout = useCallback((callback: () => void, delayMs: number) => {
        const timeoutId = setTimeout(() => {
            pendingTimeoutIdsRef.current = pendingTimeoutIdsRef.current.filter((pendingId) => pendingId !== timeoutId);
            callback();
        }, delayMs);

        pendingTimeoutIdsRef.current.push(timeoutId);
    }, []);

    useFocusEffect(useCallback(() => clearScheduledTimeouts, [clearScheduledTimeouts]));

    return { scheduleTimeout, clearScheduledTimeouts };
};
