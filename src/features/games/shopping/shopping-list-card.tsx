import { Fragment } from "react";

import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { Chip } from "@/shared/components/ui";
import { colors, shadows } from "@/shared/utils";

import type { IShoppingItem } from "./shopping-items";

interface IShoppingListCardProps {
    items: IShoppingItem[];
}

export const ShoppingListCard = ({ items }: IShoppingListCardProps) => (
    <View className="gap-3 rounded-2xl bg-surface p-5" style={shadows.card}>
        <View className="flex-row items-center justify-between">
            <SectionLabel>Lista de compras</SectionLabel>
            <Chip label={`${items.length} itens`} tone="primary" />
        </View>

        {items.map(({ id, name, icon: Icon }, index) => (
            <Fragment key={id}>
                {index > 0 ? <View className="h-px bg-line" /> : null}
                <View className="flex-row items-center gap-3.5">
                    <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
                        <Icon size={24} color={colors.accent} strokeWidth={1.8} />
                    </View>
                    <Text className="font-semibold text-xl text-ink">{name}</Text>
                </View>
            </Fragment>
        ))}
    </View>
);
