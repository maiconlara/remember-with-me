import { DAY_IN_MS } from "@/shared/utils";

import { getSignInInviteLastShownAt } from "../storage";
import { isCloudSaveAvailable, waitForCloudAccount } from "./cloud-sync";

const SIGN_IN_INVITE_INTERVAL_MS = 7 * DAY_IN_MS;

/**
 * Tells whether the game should offer the Google sign-in as it opens: the
 * player is signed out and the invite has not shown up by itself for a week.
 *
 * @param now - Current time in milliseconds since 1970.
 */
export const isSignInInviteDue = async (now: number): Promise<boolean> => {
    if (!isCloudSaveAvailable()) return false;

    const [cloudAccount, lastShownAt] = await Promise.all([waitForCloudAccount(), getSignInInviteLastShownAt()]);
    return cloudAccount === null && now - lastShownAt >= SIGN_IN_INVITE_INTERVAL_MS;
};
