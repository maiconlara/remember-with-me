import { useNavigation, useRouter } from "expo-router";

import { isSignInInviteDue, saveSignInInviteLastShownAt } from "@/lib";

let hasCheckedInviteSinceAppOpened = false;

/**
 * Returns a function that opens the Google account window by itself when the
 * invite is due. It checks only once each time the game opens, and gives up
 * when the player has already left the home.
 */
export const useInviteToSignIn = () => {
    const router = useRouter();
    const navigation = useNavigation();

    return async () => {
        if (hasCheckedInviteSinceAppOpened) return;
        hasCheckedInviteSinceAppOpened = true;

        const now = Date.now();
        const isInviteDue = await isSignInInviteDue(now);
        if (!isInviteDue || !navigation.isFocused()) return;

        router.push("/google-account");
        await saveSignInInviteLastShownAt(now);
    };
};
