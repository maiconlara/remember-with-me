import Constants, { ExecutionEnvironment } from "expo-constants";

/**
 * Native libraries behind the cloud copy of the progress.
 */
export interface ICloudSdk {
    firebaseAuth: typeof import("@react-native-firebase/auth");
    firestore: typeof import("@react-native-firebase/firestore");
    googleSignIn: typeof import("@react-native-google-signin/google-signin");
    googleWebClientId: string;
}

let loadingCloudSdk: Promise<ICloudSdk | null> | null = null;

/**
 * Web OAuth client id that `app.config.ts` reads from `google-services.json`.
 */
const readGoogleWebClientId = (): string | null => {
    const googleWebClientId: unknown = Constants.expoConfig?.extra?.googleWebClientId;
    return typeof googleWebClientId === "string" && googleWebClientId.length > 0 ? googleWebClientId : null;
};

/**
 * Tells whether this build can save the progress in the cloud. Expo Go lacks
 * the native Firebase libraries, and builds made without
 * `google-services.json` have no Firebase project to talk to.
 */
export const isCloudSaveConfigured = (): boolean =>
    Constants.executionEnvironment !== ExecutionEnvironment.StoreClient && readGoogleWebClientId() !== null;

const importCloudSdk = async (): Promise<ICloudSdk | null> => {
    const googleWebClientId = readGoogleWebClientId();
    if (!isCloudSaveConfigured() || !googleWebClientId) return null;

    const [firebaseAuth, firestore, googleSignIn] = await Promise.all([
        import("@react-native-firebase/auth"),
        import("@react-native-firebase/firestore"),
        import("@react-native-google-signin/google-signin"),
    ]);

    return { firebaseAuth, firestore, googleSignIn, googleWebClientId };
};

/**
 * Loads Firebase and Google Sign-In once, only in builds that can use them.
 *
 * @returns `null` when the cloud copy is not configured in this build.
 */
export const loadCloudSdk = (): Promise<ICloudSdk | null> => {
    loadingCloudSdk ??= importCloudSdk();
    return loadingCloudSdk;
};
