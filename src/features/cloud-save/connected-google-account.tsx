import { Text, View } from "react-native";

import type { ICloudAccount } from "@/lib";

import { ArtPicture, WindowCard } from "@/shared/components";
import { Button, TextLink } from "@/shared/components/ui";
import { useGetTodayKey } from "@/shared/hooks";

import { useGetCloudSyncStatus, useSignOutOfCloud } from "@/services";

import { describeCloudSync } from "./cloud-sync-message";
import { GoogleLogo } from "./google-logo";

interface IConnectedGoogleAccountProps {
    cloudAccount: ICloudAccount;
    onClose: () => void;
    onAskToDelete: () => void;
}

const CLOUD_SIZE = 104;
const ACCOUNT_LOGO_SIZE = 32;

/**
 * Content of the account window while signed in: which account is connected,
 * when the progress was last saved, and the ways to sign out or to delete the
 * account.
 */
export const ConnectedGoogleAccount = ({ cloudAccount, onClose, onAskToDelete }: IConnectedGoogleAccountProps) => {
    const { data: syncStatus } = useGetCloudSyncStatus();
    const todayKey = useGetTodayKey();
    const signOutOfCloud = useSignOutOfCloud();

    const accountTitle = cloudAccount.name ?? cloudAccount.email ?? "Conta Google";
    const accountEmail = cloudAccount.name ? cloudAccount.email : null;
    const syncMessage = syncStatus ? describeCloudSync(syncStatus, todayKey) : null;

    return (
        <>
            <View className="items-center gap-3">
                <ArtPicture artName="cloudIcon" size={CLOUD_SIZE} />
                <View className="w-full" accessible testID="google-account-connected">
                    <WindowCard className="flex-row items-center gap-3">
                        <GoogleLogo size={ACCOUNT_LOGO_SIZE} />
                        <View className="flex-1">
                            <Text className="font-rounded text-lg leading-6 text-outline">{accountTitle}</Text>
                            {accountEmail ? (
                                <Text className="font-medium text-base leading-5 text-outline">{accountEmail}</Text>
                            ) : null}
                        </View>
                    </WindowCard>
                </View>
                <Text className="text-center font-medium text-lg leading-6 text-outline" testID="cloud-save-status">
                    {syncMessage ?? "Suas estrelas e seus amendoins ficam guardados nesta conta."}
                </Text>
            </View>

            <View className="gap-2.5">
                <Button onPress={onClose} testID="google-account-close">
                    Fechar
                </Button>
                <Button
                    variant="outline"
                    height={56}
                    onPress={() => signOutOfCloud.mutate()}
                    isDisabled={signOutOfCloud.isPending}
                    testID="cloud-save-sign-out"
                >
                    {signOutOfCloud.isPending ? "Saindo..." : "Sair da conta"}
                </Button>
                {signOutOfCloud.isError ? (
                    <Text className="text-center font-semibold text-base leading-5 text-red-400">
                        Não deu para sair agora. Tente de novo.
                    </Text>
                ) : null}
            </View>

            <View className="-my-2 items-center">
                <TextLink onPress={onAskToDelete} testID="cloud-save-delete-account">
                    Apagar minha conta
                </TextLink>
            </View>
        </>
    );
};
