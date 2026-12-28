import { Text } from "react-native";

import { PressableScale } from "../pressable-scale";

interface ITextLinkProps {
    children: string;
    onPress: () => void;
    accessibilityRole?: "link" | "button";
    accessibilityHint?: string;
    testID?: string;
}

/**
 * Underlined text that works as a quiet button, for what the player rarely
 * needs. The touch area is taller than the letters.
 */
export const TextLink = ({
    children,
    onPress,
    accessibilityRole = "button",
    accessibilityHint,
    testID,
}: ITextLinkProps) => (
    <PressableScale
        onPress={onPress}
        className="px-1.5 py-2.5"
        hasTapFeedback
        accessibilityRole={accessibilityRole}
        accessibilityHint={accessibilityHint}
        accessibilityLabel={children}
        testID={testID}
    >
        <Text className="text-center font-semibold text-base text-outline underline">{children}</Text>
    </PressableScale>
);
