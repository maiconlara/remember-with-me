import { useState } from "react";

const lastMeasures = new Map<string, number>();

/**
 * Size that is only known after the phone lays out the screen. It starts with
 * the last one measured in the same place, so what depends on it is complete
 * from the first moment.
 *
 * @param measureKey - Names the place, the same every time it shows up.
 * @returns The size, `null` while it was never measured, and the function that
 *          stores it.
 */
export const useRememberedMeasure = (measureKey: string) => {
    const [measure, setMeasure] = useState(() => lastMeasures.get(measureKey) ?? null);

    const storeMeasure = (newMeasure: number) => {
        lastMeasures.set(measureKey, newMeasure);
        setMeasure(newMeasure);
    };

    return { measure, storeMeasure };
};
