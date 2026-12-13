import { Text, View } from "react-native";

import { Check } from "lucide-react-native";

import { PressableScale } from "@/shared/components";
import { cn, colors, shadows } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";

export type TShoppingOptionState = "idle" | "found" | "wrong" | "missed" | "dimmed";

interface IShoppingOptionTileProps {
    item: IShoppingItem;
    state: TShoppingOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (item: IShoppingItem) => void;
}

const TILE_HEIGHT = 124;

const CONTAINER_CLASSES: Record<TShoppingOptionState, string> = {
    idle: "border-transparent bg-surface",
    found: "border-green-300 bg-green-200",
    wrong: "border-yellow-300 bg-yellow-200",
    missed: "border-primary-500 bg-surface",
    dimmed: "border-transparent bg-surface opacity-40",
};

const CAPTIONS: Partial<Record<TShoppingOptionState, { text: string; className: string }>> = {
    wrong: { text: "Não estava", className: "text-yellow-400" },
    missed: { text: "Estava na lista", className: "text-accent" },
};

export const ShoppingOptionTile = ({ item, state, width, isDisabled, onPress }: IShoppingOptionTileProps) => {
    const { icon: Icon, name } = item;
    const caption = CAPTIONS[state];

    return (
        <PressableScale
            onPress={() => onPress(item)}
            isDisabled={isDisabled}
            hasHaptic
            accessibilityLabel={name}
            style={[{ width, height: TILE_HEIGHT }, state === "idle" ? shadows.card : null]}
            className={cn("items-center justify-center gap-1.5 rounded-2xl border-2 px-2", CONTAINER_CLASSES[state])}
        >
            <View
                className={cn(
                    "h-12 w-12 items-center justify-center rounded-xl",
                    state === "idle" ? "bg-primary-50" : "bg-surface",
                )}
            >
                <Icon size={24} color={colors.accent} strokeWidth={1.8} />
            </View>

            <Text className="text-center font-semibold text-base text-ink" numberOfLines={1}>
                {name}
            </Text>

            <Text className={cn("h-4 text-center font-semibold text-xs", caption?.className)} numberOfLines={1}>
                {caption?.text ?? ""}
            </Text>

            {state === "found" ? (
                <View className="absolute right-2 top-2 h-6 w-6 items-center justify-center rounded-full bg-green-400">
                    <Check size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
            ) : null}
        </PressableScale>
    );
};
