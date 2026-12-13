import { useRouter } from "expo-router";

/**
 * Returns a function that closes a screen opened as a modal: it goes back to
 * the screen underneath, or to the home when the modal was opened directly.
 */
export const useCloseModalScreen = () => {
    const router = useRouter();

    return () => {
        if (router.canGoBack()) {
            router.back();
            return;
        }
        router.replace("/");
    };
};
