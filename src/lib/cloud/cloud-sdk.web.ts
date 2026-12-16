import type { ICloudSdk } from "./cloud-sdk";

export type { ICloudSdk };

/**
 * The cloud copy is only offered in the phone apps, so the web version never
 * loads Firebase.
 */
export const isCloudSaveConfigured = (): boolean => false;

export const loadCloudSdk = (): Promise<ICloudSdk | null> => Promise.resolve(null);
