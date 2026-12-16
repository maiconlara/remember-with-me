/**
 * Compares two JSON values by content, ignoring the order of object keys.
 */
export const areJsonValuesEqual = (firstValue: unknown, secondValue: unknown): boolean => {
    if (firstValue === secondValue) return true;
    if (typeof firstValue !== "object" || typeof secondValue !== "object") return false;
    if (firstValue === null || secondValue === null) return false;
    if (Array.isArray(firstValue) !== Array.isArray(secondValue)) return false;

    const firstRecord = firstValue as Record<string, unknown>;
    const secondRecord = secondValue as Record<string, unknown>;
    const firstKeys = Object.keys(firstRecord);

    return (
        firstKeys.length === Object.keys(secondRecord).length &&
        firstKeys.every((key) => key in secondRecord && areJsonValuesEqual(firstRecord[key], secondRecord[key]))
    );
};
