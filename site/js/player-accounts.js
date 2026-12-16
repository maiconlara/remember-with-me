import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
    GoogleAuthProvider,
    browserPopupRedirectResolver,
    deleteUser,
    getAdditionalUserInfo,
    inMemoryPersistence,
    initializeAuth,
    signInWithPopup,
    signOut,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { deleteDoc, doc, getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js";

const FIREBASE_CONFIG_URL = "/__/firebase/init.json";
const PLAYERS_COLLECTION = "players";

const fetchFirebaseConfig = async () => {
    const response = await fetch(FIREBASE_CONFIG_URL);
    if (!response.ok) throw new Error(`Firebase config request failed with status ${response.status}`);
    return response.json();
};

/**
 * Connects to the accounts of the game. Firebase Hosting serves the project
 * config, so no key is written in this public repository. The sign-in lives
 * only in memory and ends when the page closes.
 */
export const connectToPlayerAccounts = async () => {
    const firebaseApp = initializeApp(await fetchFirebaseConfig());
    const firestore = getFirestore(firebaseApp);
    const auth = initializeAuth(firebaseApp, {
        persistence: inMemoryPersistence,
        popupRedirectResolver: browserPopupRedirectResolver,
    });
    const googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: "select_account" });

    return {
        /**
         * Opens the Google account picker. Signing in with an account the game
         * never saw creates one, so that empty account is deleted right away.
         */
        signInToPlayerAccount: async () => {
            const credential = await signInWithPopup(auth, googleProvider);
            const { email } = credential.user;

            if (getAdditionalUserInfo(credential)?.isNewUser) {
                await deleteUser(credential.user);
                return { hasPlayerAccount: false, email };
            }
            return { hasPlayerAccount: true, email };
        },

        deletePlayerAccount: async () => {
            const player = auth.currentUser;
            await deleteDoc(doc(firestore, PLAYERS_COLLECTION, player.uid));
            await deleteUser(player);
        },

        signOutOfPlayerAccount: () => signOut(auth),
    };
};
