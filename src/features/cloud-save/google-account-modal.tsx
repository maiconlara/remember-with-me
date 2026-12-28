import { useState } from "react";

import { Text, View } from "react-native";

import { isCloudSaveAvailable } from "@/lib";

import { ArtPicture, GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

import { useGetCloudAccount, useSignInToCloud } from "@/services";

import { CloudSignInAction } from "./cloud-sign-in-action";
import { ConnectedGoogleAccount } from "./connected-google-account";
import { DeleteCloudAccountConfirmation } from "./delete-cloud-account-confirmation";

const CLOUD_SIZE = 116;
const TEXT_CLASS_NAME = "text-center font-medium text-lg leading-6 text-outline";

/**
 * Window about the Google account: invites a signed-out player to sign in, and
 * shows a signed-in one which account is connected, with the ways to leave it.
 * It stays open after signing in, so the player sees the account connected.
 * Where the cloud copy does not exist, on the web and in Expo Go, it only tells
 * that the progress stays on the device.
 */
export const GoogleAccountModal = () => {
    const closeGoogleAccount = useCloseModalScreen();
    const { data: cloudAccount } = useGetCloudAccount();
    const signInToCloud = useSignInToCloud();
    const [isConfirmingDeletion, setIsConfirmingDeletion] = useState(false);

    const cancelDeletion = () => setIsConfirmingDeletion(false);

    if (cloudAccount && isConfirmingDeletion) {
        return (
            <GameModal title="Apagar a conta?" onClose={cancelDeletion} closeLabel="Manter minha conta">
                <DeleteCloudAccountConfirmation accountEmail={cloudAccount.email} onCancel={cancelDeletion} />
            </GameModal>
        );
    }

    if (cloudAccount) {
        return (
            <GameModal title="Conta conectada" onClose={closeGoogleAccount} closeLabel="Fechar">
                <ConnectedGoogleAccount
                    cloudAccount={cloudAccount}
                    onClose={closeGoogleAccount}
                    onAskToDelete={() => setIsConfirmingDeletion(true)}
                />
            </GameModal>
        );
    }

    if (!isCloudSaveAvailable()) {
        return (
            <GameModal title="Jogando sem conta" onClose={closeGoogleAccount} closeLabel="Fechar">
                <View className="items-center gap-3">
                    <ArtPicture artName="cloudIcon" size={CLOUD_SIZE} />
                    <Text className={TEXT_CLASS_NAME}>
                        Seu progresso está salvo neste aparelho. Para guardar também na sua conta Google, jogue pelo
                        aplicativo do celular.
                    </Text>
                </View>
                <Button onPress={closeGoogleAccount} testID="google-account-close">
                    Fechar
                </Button>
            </GameModal>
        );
    }

    return (
        <GameModal title="Guarde seu jogo" onClose={closeGoogleAccount} closeLabel="Agora não">
            <View className="items-center gap-3">
                <ArtPicture artName="cloudIcon" size={CLOUD_SIZE} />
                <Text className={TEXT_CLASS_NAME}>
                    Entre com sua conta Google. Se trocar de celular, suas estrelas e seus amendoins vão junto.
                </Text>
            </View>

            <View className="gap-2.5">
                <CloudSignInAction signInToCloud={signInToCloud} testID="google-account-sign-in" />
                <Button variant="outline" height={56} onPress={closeGoogleAccount} testID="google-account-not-now">
                    Agora não
                </Button>
            </View>
        </GameModal>
    );
};
