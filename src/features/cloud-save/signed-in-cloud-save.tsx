import { useState } from "react";

import { Text, View } from "react-native";

import { CloudCheck } from "lucide-react-native";

import type { ICloudAccount } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { cn, colors } from "@/shared/utils";

import { useGetCloudSyncStatus, useSignOutOfCloud } from "@/services";

import { describeCloudSync } from "./cloud-sync-message";
import { DeleteCloudAccountConfirmation } from "./delete-cloud-account-confirmation";

interface ISignedInCloudSaveProps {
    cloudAccount: ICloudAccount;
}

/**
 * Content of the cloud card while signed in: the account, when the progress
 * was last saved, and the buttons to sign out or delete the account.
 */
export const SignedInCloudSave = ({ cloudAccount }: ISignedInCloudSaveProps) => {
    const { data: syncStatus } = useGetCloudSyncStatus();
    const signOutOfCloud = useSignOutOfCloud();
    const [isConfirmingDeletion, setIsConfirmingDeletion] = useState(false);

    const syncMessage = syncStatus ? describeCloudSync(syncStatus, new Date()) : null;
    const isWaitingForInternet = syncStatus?.state === "waiting-for-internet";
    const accountDescription = cloudAccount.email ? `na conta Google ${cloudAccount.email}` : "na sua conta Google";

    return (
        <>
            <View className="gap-1">
                <View className="flex-row items-center gap-2">
                    <CloudCheck size={26} color={colors.jade.deep} strokeWidth={2.6} />
                    <SectionLabel className="flex-1">Progresso guardado</SectionLabel>
                </View>
                <Text className="font-medium text-base leading-[22px] text-ink-soft">
                    Suas estrelas e sua evolução ficam guardadas {accountDescription}. Se trocar de celular, é só entrar
                    com a mesma conta.
                </Text>
                {syncMessage ? (
                    <Text
                        className={cn(
                            "font-semibold text-base leading-[22px]",
                            isWaitingForInternet ? "text-yellow-400" : "text-jade-deep",
                        )}
                        testID="cloud-save-status"
                    >
                        {syncMessage}
                    </Text>
                ) : null}
            </View>

            {isConfirmingDeletion ? (
                <DeleteCloudAccountConfirmation
                    accountEmail={cloudAccount.email}
                    onCancel={() => setIsConfirmingDeletion(false)}
                />
            ) : (
                <View className="gap-2">
                    <Button
                        variant="outline"
                        onPress={() => signOutOfCloud.mutate()}
                        isDisabled={signOutOfCloud.isPending}
                        testID="cloud-save-sign-out"
                    >
                        {signOutOfCloud.isPending ? "Saindo..." : "Sair da conta"}
                    </Button>
                    <Button
                        variant="ghost"
                        onPress={() => setIsConfirmingDeletion(true)}
                        testID="cloud-save-delete-account"
                    >
                        Apagar minha conta
                    </Button>

                    {signOutOfCloud.isError ? (
                        <Text className="text-center font-semibold text-base leading-[22px] text-red-400">
                            Não deu para sair agora. Tente de novo.
                        </Text>
                    ) : null}
                </View>
            )}
        </>
    );
};
