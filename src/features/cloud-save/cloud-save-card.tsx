import { Text, View } from "react-native";

import { isCloudSaveAvailable } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { shadows } from "@/shared/utils";

import { useGetCloudAccount, useSignInToCloud } from "@/services";

import { CloudSignInAction } from "./cloud-sign-in-action";
import { SignedInCloudSave } from "./signed-in-cloud-save";

const SignedOutCloudSave = () => {
    const signInToCloud = useSignInToCloud();

    return (
        <>
            <View className="gap-1">
                <SectionLabel>Guarde seu progresso</SectionLabel>
                <Text className="font-medium text-base leading-[22px] text-ink-soft">
                    Entre com sua conta Google e suas estrelas ficam guardadas. Se trocar de celular, é só entrar de
                    novo para continuar de onde parou.
                </Text>
            </View>

            <CloudSignInAction signInToCloud={signInToCloud} testID="cloud-save-sign-in" />
        </>
    );
};

/**
 * Card in the progress screen that keeps a copy of the progress in the
 * player's Google account. Hidden where the copy is not available: on the web
 * and in Expo Go.
 */
export const CloudSaveCard = () => {
    const { data: cloudAccount } = useGetCloudAccount();

    if (!isCloudSaveAvailable() || cloudAccount === undefined) return null;

    return (
        <View className="gap-4 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5" style={shadows.card}>
            {cloudAccount ? <SignedInCloudSave cloudAccount={cloudAccount} /> : <SignedOutCloudSave />}
        </View>
    );
};
