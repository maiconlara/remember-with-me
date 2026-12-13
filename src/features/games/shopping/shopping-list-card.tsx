import { Fragment } from "react";

import { Text, View } from "react-native";

import { SectionLabel } from "@/shared/components";
import { Chip } from "@/shared/components/ui";
import { Illustration } from "@/shared/illustrations";
import { shadows } from "@/shared/utils";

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

        {items.map(({ id, name, illustration }, index) => (
            <Fragment key={id}>
                {index > 0 ? <View className="h-px bg-line" /> : null}
                <View className="flex-row items-center gap-4">
                    <View className="h-14 w-14 items-center justify-center rounded-2xl bg-background">
                        <Illustration name={illustration} size={40} />
                    </View>
                    <Text className="font-semibold text-xl text-ink">{name}</Text>
                </View>
            </Fragment>
        ))}
    </View>
);
