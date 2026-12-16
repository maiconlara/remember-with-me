import { Text, View } from "react-native";

import { isWrongGoogleAccountError } from "@/lib";

import { Button } from "@/shared/components/ui";

import { useDeleteCloudAccount } from "@/services";

interface IDeleteCloudAccountConfirmationProps {
    accountEmail: string | null;
    onCancel: () => void;
}

const describeDeletionError = (error: unknown, accountEmail: string | null): string => {
    if (!isWrongGoogleAccountError(error)) return "Não deu para apagar agora. Confira a internet e tente de novo.";
    if (accountEmail) return `Essa não é a conta ligada ao jogo. Escolha ${accountEmail}.`;
    return "Essa não é a conta ligada ao jogo. Escolha a mesma conta que você usou para entrar.";
};

/**
 * Second step of deleting the account: explains what goes away and asks the
 * player to pick the Google account again, which Firebase requires.
 */
export const DeleteCloudAccountConfirmation = ({ accountEmail, onCancel }: IDeleteCloudAccountConfirmationProps) => {
    const deleteCloudAccount = useDeleteCloudAccount();

    return (
        <View className="gap-3 rounded-[28px] border-2 border-red-300 bg-red-200 p-5">
            <Text className="font-bold text-lg text-ink">Apagar sua conta?</Text>
            <Text className="font-medium text-base leading-[22px] text-ink-soft">
                A cópia do seu progresso guardada na internet é apagada e o jogo deixa de usar sua conta Google. O
                progresso continua neste celular. Para confirmar, escolha sua conta Google mais uma vez.
            </Text>
            <Button
                variant="danger"
                onPress={() => deleteCloudAccount.mutate()}
                isDisabled={deleteCloudAccount.isPending}
                testID="cloud-save-confirm-deletion"
            >
                {deleteCloudAccount.isPending ? "Apagando..." : "Apagar conta"}
            </Button>
            <Button variant="outline" onPress={onCancel} isDisabled={deleteCloudAccount.isPending}>
                Cancelar
            </Button>

            {deleteCloudAccount.isError ? (
                <Text className="text-center font-semibold text-base leading-[22px] text-red-400">
                    {describeDeletionError(deleteCloudAccount.error, accountEmail)}
                </Text>
            ) : null}
        </View>
    );
};
