import AsyncStorage from "@react-native-async-storage/async-storage";

let pendingWrite: Promise<unknown> = Promise.resolve();

export const readJson = async <T>(key: string, fallback: T): Promise<T> => {
    try {
        const storedValue = await AsyncStorage.getItem(key);
        return storedValue ? (JSON.parse(storedValue) as T) : fallback;
    } catch (_) {
        return fallback;
    }
};

/**
 * Reads, updates and writes back a stored JSON value. Writes run one at a
 * time, so two saves fired in quick succession never overwrite each other.
 *
 * @param key - Storage key.
 * @param fallback - Value used when nothing is stored yet.
 * @param update - Pure function that receives the current value and returns the next one.
 * @returns The value that was written.
 */
export const updateJson = <T>(key: string, fallback: T, update: (currentValue: T) => T): Promise<T> => {
    const write = pendingWrite.then(async () => {
        const currentValue = await readJson(key, fallback);
        const nextValue = update(currentValue);
        await AsyncStorage.setItem(key, JSON.stringify(nextValue));
        return nextValue;
    });

    pendingWrite = write.catch(() => undefined);

    return write;
};

export const removeJson = async (key: string): Promise<void> => {
    await pendingWrite;
    await AsyncStorage.removeItem(key);
};
