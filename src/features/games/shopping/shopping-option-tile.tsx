import { Text, View } from "react-native";

import { Check, X } from "lucide-react-native";

import { PressableDepth } from "@/shared/components";
import { Illustration } from "@/shared/illustrations";
import { cn } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";

export type TShoppingOptionState = "idle" | "found" | "wrong" | "missed" | "dimmed";

interface IShoppingOptionTileProps {
    item: IShoppingItem;
    state: TShoppingOptionState;
    width: number;
    isDisabled: boolean;
    onPress: (item: IShoppingItem) => void;
}

const TILE_HEIGHT = 132;
const TILE_RADIUS = 18;
const ILLUSTRATION_SIZE = 56;

const FACE_CLASSES: Record<TShoppingOptionState, string> = {
    idle: "border-line bg-surface",
    found: "border-green-300 bg-green-200",
    wrong: "border-red-300 bg-red-200",
    missed: "border-primary-500 bg-surface",
    dimmed: "border-line bg-surface",
};

const EDGE_CLASSES: Record<TShoppingOptionState, string> = {
    idle: "bg-line",
    found: "bg-green-300",
    wrong: "bg-red-300",
    missed: "bg-primary-500",
    dimmed: "bg-line",
};

const CAPTIONS: Partial<Record<TShoppingOptionState, { text: string; className: string }>> = {
    wrong: { text: "Não estava", className: "text-red-500" },
    missed: { text: "Estava na lista", className: "text-accent" },
};

export const ShoppingOptionTile = ({ item, state, width, isDisabled, onPress }: IShoppingOptionTileProps) => {
    const { illustration, name } = item;
    const caption = CAPTIONS[state];

    return (
        <PressableDepth
            onPress={() => onPress(item)}
            isDisabled={isDisabled}
            hasHaptic
            accessibilityLabel={name}
            radius={TILE_RADIUS}
            faceClassName={cn("items-center justify-center gap-1 border-2 px-2", FACE_CLASSES[state])}
            faceStyle={{ height: TILE_HEIGHT }}
            edgeClassName={EDGE_CLASSES[state]}
            className={cn(state === "dimmed" && "opacity-40")}
            style={{ width }}
        >
            <Illustration name={illustration} size={ILLUSTRATION_SIZE} />

            <Text className="text-center font-bold text-base text-ink" numberOfLines={1}>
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

            {state === "wrong" ? (
                <View className="absolute right-2 top-2 h-6 w-6 items-center justify-center rounded-full bg-red-400">
                    <X size={14} color="#FFFFFF" strokeWidth={3} />
                </View>
            ) : null}
        </PressableDepth>
    );
};
