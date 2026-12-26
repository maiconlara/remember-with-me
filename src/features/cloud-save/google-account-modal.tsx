import { Text, View } from "react-native";

import { Cloud, CloudCheck, Smartphone } from "lucide-react-native";

import { type ICloudAccount, isCloudSaveAvailable } from "@/lib";

import { GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";
import { cn } from "@/shared/utils";

import { useGetCloudAccount, useGetCloudSyncStatus, useSignInToCloud } from "@/services";

import { CloudSignInAction } from "./cloud-sign-in-action";
import { describeCloudSync } from "./cloud-sync-message";
import { GoogleLogo } from "./google-logo";

interface IConnectedGoogleAccountProps {
    cloudAccount: ICloudAccount;
}

const ACCOUNT_LOGO_SIZE = 32;

const ConnectedGoogleAccount = ({ cloudAccount }: IConnectedGoogleAccountProps) => {
    const { data: syncStatus } = useGetCloudSyncStatus();

    const accountTitle = cloudAccount.name ?? cloudAccount.email ?? "Conta Google";
    const accountEmail = cloudAccount.name ? cloudAccount.email : null;
    const syncMessage = syncStatus ? describeCloudSync(syncStatus, new Date()) : null;

    return (
        <View className="gap-3">
            <View
                className="flex-row items-center gap-3 rounded-[20px] border-2 border-[#EAD9B8] bg-white px-4 py-3"
                accessible
                testID="google-account-connected"
            >
                <GoogleLogo size={ACCOUNT_LOGO_SIZE} />
                <View className="flex-1">
                    <Text className="font-bold text-lg text-ink">{accountTitle}</Text>
                    {accountEmail ? <Text className="font-medium text-base text-ink-soft">{accountEmail}</Text> : null}
                </View>
            </View>

            {syncMessage ? (
                <Text
                    className={cn(
                        "font-semibold text-base leading-[22px]",
                        syncStatus?.state === "waiting-for-internet" ? "text-yellow-400" : "text-jade-deep",
                    )}
                >
                    {syncMessage}
                </Text>
            ) : null}
            <Text className="font-medium text-base leading-[22px] text-ink-soft">
                Para sair ou apagar a conta, abra Evolução.
            </Text>
        </View>
    );
};

/**
 * Window about the Google account, opened from the home: invites a signed-out
 * player to sign in, and shows which account is connected to a signed-in one.
 * It stays open after signing in, so the player sees the account connected.
 * Where the cloud copy does not exist, on the web and in Expo Go, it only tells
 * that the progress stays on the device.
 */
export const GoogleAccountModal = () => {
    const closeGoogleAccount = useCloseModalScreen();
    const { data: cloudAccount } = useGetCloudAccount();
    const signInToCloud = useSignInToCloud();

    if (cloudAccount) {
        return (
            <GameModal icon={CloudCheck} title="Conta conectada" onClose={closeGoogleAccount} closeLabel="Fechar">
                <ConnectedGoogleAccount cloudAccount={cloudAccount} />
                <Button onPress={closeGoogleAccount} testID="google-account-close">
                    Fechar
                </Button>
            </GameModal>
        );
    }

    if (!isCloudSaveAvailable()) {
        return (
            <GameModal icon={Smartphone} title="Jogando sem conta" onClose={closeGoogleAccount} closeLabel="Fechar">
                <Text className="font-sans text-xl leading-7 text-ink-soft">
                    Seu progresso está salvo neste aparelho. Para guardar também na sua conta Google, jogue pelo
                    aplicativo do celular.
                </Text>
                <Button onPress={closeGoogleAccount} testID="google-account-close">
                    Fechar
                </Button>
            </GameModal>
        );
    }

    return (
        <GameModal icon={Cloud} title="Guarde seu progresso" onClose={closeGoogleAccount} closeLabel="Agora não">
            <Text className="font-sans text-xl leading-7 text-ink-soft">
                Entre com sua conta Google e suas estrelas ficam guardadas. Se trocar de celular, é só entrar de novo
                para continuar de onde parou.
            </Text>

            <View className="gap-3">
                <CloudSignInAction signInToCloud={signInToCloud} testID="google-account-sign-in" />
                <Button variant="outline" onPress={closeGoogleAccount} testID="google-account-not-now">
                    Agora não
                </Button>
            </View>
        </GameModal>
    );
};
