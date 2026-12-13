import { Text, View } from "react-native";

import { PressableScale } from "@/shared/components";
import { cn, colors, shadows } from "@/shared/utils";

import type { IPlacesObject } from "./places-objects";

export type TDrawerState = "open" | "closed" | "found" | "revealed" | "not-here";

interface IDrawerCellProps {
    cellIndex: number;
    object: IPlacesObject | null;
    state: TDrawerState;
    width: number;
    height: number;
    isDisabled: boolean;
    onPress: (cellIndex: number) => void;
}

const CONTAINER_CLASSES: Record<TDrawerState, string> = {
    open: "border-transparent bg-surface",
    closed: "border-line bg-cream",
    found: "border-green-300 bg-green-200",
    revealed: "border-primary-500 bg-surface",
    "not-here": "border-yellow-300 bg-yellow-200",
};

const LONG_NAME_MIN_LENGTH = 10;

const OBJECT_ICON_COLORS: Partial<Record<TDrawerState, string>> = {
    open: colors.accent,
    found: colors.green[400],
    revealed: colors.accent,
};

export const DrawerCell = ({ cellIndex, object, state, width, height, isDisabled, onPress }: IDrawerCellProps) => {
    const iconColor = OBJECT_ICON_COLORS[state];
    const isShowingObject = Boolean(object && iconColor);

    return (
        <PressableScale
            onPress={() => onPress(cellIndex)}
            isDisabled={isDisabled}
            hasHaptic
            scaleTo={0.95}
            accessibilityLabel={state === "closed" ? "Gaveta fechada" : (object?.name ?? "Gaveta vazia")}
            style={[{ width, height }, state === "open" ? shadows.card : null]}
            className={cn("items-center justify-center gap-1.5 rounded-2xl border-2 px-1.5", CONTAINER_CLASSES[state])}
        >
            {state === "closed" ? <View className="h-2 w-10 rounded-full bg-line" /> : null}

            {state === "not-here" ? (
                <Text className="text-center font-semibold text-sm text-yellow-400">Não está aqui</Text>
            ) : null}

            {isShowingObject && object && iconColor ? (
                <>
                    <View
                        className={cn(
                            "h-11 w-11 items-center justify-center rounded-xl",
                            state === "open" || state === "revealed" ? "bg-primary-50" : "bg-surface",
                        )}
                    >
                        <object.icon size={24} color={iconColor} strokeWidth={1.8} />
                    </View>
                    <Text
                        className={cn(
                            "text-center font-semibold text-ink",
                            object.name.length >= LONG_NAME_MIN_LENGTH ? "text-xs" : "text-sm",
                        )}
                        numberOfLines={1}
                    >
                        {object.name}
                    </Text>
                </>
            ) : null}
        </PressableScale>
    );
};
