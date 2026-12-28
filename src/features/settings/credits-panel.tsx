import { Linking, Text, View } from "react-native";

import { Button, TextLink } from "@/shared/components/ui";

interface ICreditsPanelProps {
    onBack: () => void;
}

const CREATOR_NAME = "Maicon\u00A0Lara";
const CREATOR_INSTAGRAM_URL = "https://www.instagram.com/maiconlara1/";
const TEXT_CLASS_NAME = "text-center font-medium text-[17px] leading-6 text-outline";

const openCreatorInstagram = () => {
    Linking.openURL(CREATOR_INSTAGRAM_URL).catch(() => undefined);
};

/**
 * Who made the game and where its pictures come from, inside the settings
 * window.
 */
export const CreditsPanel = ({ onBack }: ICreditsPanelProps) => (
    <>
        <View className="gap-4">
            <View className="items-center">
                <Text className={TEXT_CLASS_NAME}>Jogo feito por</Text>
                <TextLink
                    onPress={openCreatorInstagram}
                    accessibilityRole="link"
                    accessibilityHint="Abre o Instagram"
                    testID="settings-creator-link"
                >
                    {CREATOR_NAME}
                </TextLink>
            </View>
            <Text className={TEXT_CLASS_NAME}>Ilustrações feitas com o Google Gemini.</Text>
            <Text className={TEXT_CLASS_NAME}>Figuras dos objetos: Fluent Emoji, da Microsoft.</Text>
        </View>

        <Button onPress={onBack} testID="settings-panel-back">
            Voltar
        </Button>
    </>
);
