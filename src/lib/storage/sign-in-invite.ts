import { readJson, updateJson } from "./json-store";
import { STORAGE_KEYS } from "./keys";

interface ISignInInviteRecord {
    lastShownAt: number;
}

const NEVER_SHOWN: ISignInInviteRecord = { lastShownAt: 0 };

/**
 * @returns When the sign-in invite last opened by itself, in milliseconds
 *          since 1970, or 0 when it never did.
 */
export const getSignInInviteLastShownAt = async (): Promise<number> => {
    const inviteRecord = await readJson(STORAGE_KEYS.SIGN_IN_INVITE, NEVER_SHOWN);
    return inviteRecord.lastShownAt;
};

export const saveSignInInviteLastShownAt = (lastShownAt: number) =>
    updateJson(STORAGE_KEYS.SIGN_IN_INVITE, NEVER_SHOWN, () => ({ lastShownAt }));
