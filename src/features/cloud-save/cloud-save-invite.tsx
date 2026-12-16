import { Text, View } from "react-native";

import { isCloudSaveAvailable } from "@/lib";

import { SectionLabel } from "@/shared/components";
import { shadows } from "@/shared/utils";

import { useGetCloudAccount, useSignInToCloud } from "@/services";

import { CloudSignInAction } from "./cloud-sign-in-action";

interface ICloudSaveInviteProps {
    completedTrainingDays: number;
}

const TRAINING_DAYS_BEFORE_INVITE = 3;
const CARD_CLASS_NAME = "w-full gap-3 rounded-[28px] border-[3px] border-outline bg-[#FFF8EC] p-5";

/**
 * Invitation on the end-of-training screen to save the progress in a Google
 * account, shown once the player has a few days of training to lose. Stays on
 * screen while signing in, then confirms that the progress is saved.
 *
 * @param completedTrainingDays - Days on which the daily training was finished.
 */
export const CloudSaveInvite = ({ completedTrainingDays }: ICloudSaveInviteProps) => {
    const { data: cloudAccount } = useGetCloudAccount();
    const signInToCloud = useSignInToCloud();

    if (!isCloudSaveAvailable() || cloudAccount === undefined) return null;

    if (signInToCloud.data === true) {
        return (
            <View className={CARD_CLASS_NAME} style={shadows.card}>
                <Text className="text-center font-semibold text-lg leading-7 text-jade-deep">
                    Pronto! Seu progresso está guardado na sua conta Google.
                </Text>
            </View>
        );
    }

    const isInviting =
        signInToCloud.isPending || (cloudAccount === null && completedTrainingDays >= TRAINING_DAYS_BEFORE_INVITE);
    if (!isInviting) return null;

    return (
        <View className={CARD_CLASS_NAME} style={shadows.card}>
            <View className="gap-1">
                <SectionLabel>Não perca seu progresso</SectionLabel>
                <Text className="font-medium text-base leading-[22px] text-ink-soft">
                    Você já treinou {completedTrainingDays} dias. Entre com sua conta Google para guardar suas estrelas,
                    mesmo se trocar de celular.
                </Text>
            </View>

            <CloudSignInAction signInToCloud={signInToCloud} testID="cloud-save-invite-sign-in" />
        </View>
    );
};
