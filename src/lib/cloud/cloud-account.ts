import type { User } from "@react-native-firebase/auth";

import type { ICloudSdk } from "./cloud-sdk";
import { deleteRemotePlayerSave } from "./remote-player-save";
import { withTimeout } from "./with-timeout";

/**
 * Google account the progress is saved to.
 */
export interface ICloudAccount {
    id: string;
    email: string | null;
    name: string | null;
}

const WRONG_ACCOUNT_ERROR_CODE = "auth/user-mismatch";
const REJECTED_ACCOUNT_ERROR_CODES = [
    "auth/user-not-found",
    "auth/user-token-expired",
    "auth/user-disabled",
    "auth/invalid-user-token",
];
const ACCOUNT_CHECK_TIMEOUT_MS = 15_000;

let isGoogleSignInConfigured = false;

const getErrorCode = (error: unknown): string | null =>
    typeof error === "object" && error !== null && "code" in error ? String(error.code) : null;

const toCloudAccount = (user: User | null): ICloudAccount | null =>
    user ? { id: user.uid, email: user.email, name: user.displayName } : null;

/**
 * Calls `onChange` with the signed-in account right away and every time it
 * changes. Firebase keeps the player signed in between app launches.
 *
 * @returns A function that stops listening.
 */
export const listenToCloudAccount = (cloudSdk: ICloudSdk, onChange: (cloudAccount: ICloudAccount | null) => void) => {
    const { getAuth, onAuthStateChanged } = cloudSdk.firebaseAuth;
    return onAuthStateChanged(getAuth(), (user) => onChange(toCloudAccount(user)));
};

/**
 * Opens the phone's Google account picker.
 *
 * @returns The ID token of the chosen account, or `null` when the player
 *          closes the picker.
 */
const pickGoogleIdToken = async (cloudSdk: ICloudSdk): Promise<string | null> => {
    const { GoogleSignin, isSuccessResponse } = cloudSdk.googleSignIn;

    if (!isGoogleSignInConfigured) {
        GoogleSignin.configure({ webClientId: cloudSdk.googleWebClientId });
        isGoogleSignInConfigured = true;
    }

    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();

    return isSuccessResponse(response) ? response.data.idToken : null;
};

/**
 * @returns `false` when the player closes the account picker.
 */
export const signInWithGoogleAccount = async (cloudSdk: ICloudSdk): Promise<boolean> => {
    const googleIdToken = await pickGoogleIdToken(cloudSdk);
    if (!googleIdToken) return false;

    const { getAuth, GoogleAuthProvider, signInWithCredential } = cloudSdk.firebaseAuth;
    await signInWithCredential(getAuth(), GoogleAuthProvider.credential(googleIdToken));

    return true;
};

/**
 * Signs out of Firebase and of Google Sign-In, so the next sign in shows the
 * account picker again.
 */
export const signOutOfAccounts = async (cloudSdk: ICloudSdk): Promise<void> => {
    const { getAuth, signOut } = cloudSdk.firebaseAuth;

    await cloudSdk.googleSignIn.GoogleSignin.signOut().catch(() => null);
    if (getAuth().currentUser) await signOut(getAuth());
};

/**
 * Rejects when the account was deleted on another phone or on the website. A
 * deleted account can still write to Firestore for up to an hour with its old
 * token, and only asking for a new token reveals the deletion.
 */
export const confirmCloudAccountExists = async (cloudSdk: ICloudSdk): Promise<void> => {
    const { getAuth, getIdToken } = cloudSdk.firebaseAuth;
    const user = getAuth().currentUser;
    if (!user) throw new Error("No signed-in account");

    await withTimeout(getIdToken(user, true), ACCOUNT_CHECK_TIMEOUT_MS);
};

/**
 * Tells whether Firebase no longer accepts the signed-in account, because it
 * was deleted elsewhere or lost its access. Answers `false` when there is no
 * internet to find out.
 */
export const isCloudAccountRejected = async (cloudSdk: ICloudSdk): Promise<boolean> => {
    try {
        await confirmCloudAccountExists(cloudSdk);
        return false;
    } catch (error) {
        return REJECTED_ACCOUNT_ERROR_CODES.includes(getErrorCode(error) ?? "");
    }
};

/**
 * Deletes the cloud copy and the account. Firebase only deletes an account
 * signed in a moment ago, so the player picks the Google account again first.
 * Signing out of Google Sign-In before makes the picker show up even when it
 * would reuse the last account.
 *
 * @returns `false` when the player closes the account picker.
 */
export const deleteAccountAndRemoteSave = async (cloudSdk: ICloudSdk): Promise<boolean> => {
    const { deleteUser, getAuth, GoogleAuthProvider, reauthenticateWithCredential } = cloudSdk.firebaseAuth;
    const user = getAuth().currentUser;
    if (!user) return false;

    await cloudSdk.googleSignIn.GoogleSignin.signOut().catch(() => null);
    const googleIdToken = await pickGoogleIdToken(cloudSdk);
    if (!googleIdToken) return false;

    await reauthenticateWithCredential(user, GoogleAuthProvider.credential(googleIdToken));
    await deleteRemotePlayerSave(cloudSdk, user.uid);
    await deleteUser(user);
    await cloudSdk.googleSignIn.GoogleSignin.revokeAccess().catch(() => null);

    return true;
};

/**
 * Tells whether the player confirmed the deletion with a Google account other
 * than the one the progress is saved to.
 */
export const isWrongGoogleAccountError = (error: unknown): boolean => getErrorCode(error) === WRONG_ACCOUNT_ERROR_CODE;
