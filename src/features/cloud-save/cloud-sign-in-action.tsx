import { Text, View } from "react-native";

import type { useSignInToCloud } from "@/services";

import { GoogleSignInButton } from "./google-sign-in-button";

interface ICloudSignInActionProps {
    signInToCloud: ReturnType<typeof useSignInToCloud>;
    testID?: string;
}

/**
 * Google sign-in button with its error message. Closing the account picker
 * is not an error, so the button just goes back to normal.
 *
 * @param signInToCloud - Sign-in mutation, owned by the parent so its result
 *                        survives this button leaving the screen once the
 *                        account shows up.
 */
export const CloudSignInAction = ({ signInToCloud, testID }: ICloudSignInActionProps) => (
    <View className="gap-3">
        <GoogleSignInButton
            onPress={() => signInToCloud.mutate()}
            isLoading={signInToCloud.isPending}
            testID={testID}
        />

        {signInToCloud.isError ? (
            <Text className="text-center font-semibold text-base leading-[22px] text-red-400">
                Não deu para entrar agora. Confira a internet e tente de novo.
            </Text>
        ) : null}
    </View>
);
