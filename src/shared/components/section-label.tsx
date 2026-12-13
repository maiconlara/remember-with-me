import { Text } from "react-native";

import { cn } from "@/shared/utils";

interface ISectionLabelProps {
    children: string;
    className?: string;
    numberOfLines?: number;
}

/**
 * Small uppercase overline that names a block, the same typographic voice in every card.
 */
export const SectionLabel = ({ children, className, numberOfLines }: ISectionLabelProps) => (
    <Text
        numberOfLines={numberOfLines}
        className={cn("text-[13px] font-semibold uppercase tracking-[1.5px] text-ink-muted", className)}
    >
        {children}
    </Text>
);
