import { Text, View } from "react-native";

import { Store } from "lucide-react-native";

import { ART } from "@/shared/art";
import { BundledImage, GameModal } from "@/shared/components";
import { Button } from "@/shared/components/ui";
import { useCloseModalScreen } from "@/shared/hooks";

const SHOP_PICTURE_SIZE = 132;

/**
 * Tells that the shop is not open yet and what the peanuts will be for, so
 * the player keeps collecting them.
 */
export const ShopModal = () => {
    const closeShop = useCloseModalScreen();

    return (
        <GameModal icon={Store} title="Loja em breve" onClose={closeShop} closeLabel="Fechar">
            <View className="items-center gap-4">
                <BundledImage
                    source={ART.shopIcon}
                    contentFit="contain"
                    style={{ width: SHOP_PICTURE_SIZE, height: SHOP_PICTURE_SIZE }}
                    accessible={false}
                />
                <Text className="text-center font-sans text-xl leading-7 text-ink-soft">
                    Estamos montando a loja! Vá juntando seus amendoins: em breve você vai poder trocar por roupas para
                    o elefante.
                </Text>
            </View>

            <Button onPress={closeShop} testID="shop-close">
                Entendi
            </Button>
        </GameModal>
    );
};
