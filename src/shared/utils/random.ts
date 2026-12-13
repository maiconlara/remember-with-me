/**
 * Returns a shuffled copy of the list (Fisher-Yates), leaving the input untouched.
 */
export const shuffle = <T>(items: readonly T[]): T[] => {
    const shuffledItems = [...items];

    for (let index = shuffledItems.length - 1; index > 0; index--) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
    }

    return shuffledItems;
};

export const pickRandom = <T>(items: readonly T[], count: number): T[] => shuffle(items).slice(0, count);

export const pickOne = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)];

export const createId = (): string => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
