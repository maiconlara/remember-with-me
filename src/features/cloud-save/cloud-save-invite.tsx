import { Text, View } from "react-native";

import { isCloudSaveAvailable } from "@/lib";

import { ArtPicture, NoticeBoard, SectionLabel } from "@/shared/components";

import { useGetCloudAccount, useSignInToCloud } from "@/services";

import { CloudSignInAction } from "./cloud-sign-in-action";

interface ICloudSaveInviteProps {
    completedTrainingDays: number;
}

const TRAINING_DAYS_BEFORE_INVITE = 3;
const ICON_SIZE = 64;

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
            <NoticeBoard>
                <Text className="text-center font-semibold text-lg leading-6 text-outline">
                    Pronto! Seu progresso está guardado na sua conta Google.
                </Text>
            </NoticeBoard>
        );
    }

    const isInviting =
        signInToCloud.isPending || (cloudAccount === null && completedTrainingDays >= TRAINING_DAYS_BEFORE_INVITE);
    if (!isInviting) return null;

    return (
        <NoticeBoard>
            <View className="flex-row items-center gap-3">
                <ArtPicture artName="cloudIcon" size={ICON_SIZE} />
                <View className="flex-1 gap-1">
                    <SectionLabel>Guarde seu progresso</SectionLabel>
                    <Text className="font-medium text-base leading-5 text-outline">
                        Você já treinou {completedTrainingDays} dias. Entre com sua conta Google e nada se perde se
                        trocar de celular.
                    </Text>
                </View>
            </View>

            <CloudSignInAction signInToCloud={signInToCloud} testID="cloud-save-invite-sign-in" />
        </NoticeBoard>
    );
};
