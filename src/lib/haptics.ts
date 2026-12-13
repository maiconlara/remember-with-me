import { Platform } from "react-native";

import * as Haptics from "expo-haptics";

const hasHaptics = Platform.OS !== "web";

export const playTapHaptic = (): void => {
    if (!hasHaptics) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
};

export const playSuccessHaptic = (): void => {
    if (!hasHaptics) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
};
