import { Text } from "react-native";

import { cn } from "@/shared/utils";

interface ISectionLabelProps {
    children: string;
    className?: string;
    numberOfLines?: number;
}

/**
 * Short bold heading that names a block, written as a plain sentence so it
 * reads as an instruction rather than a dashboard label.
 */
export const SectionLabel = ({ children, className, numberOfLines }: ISectionLabelProps) => (
    <Text numberOfLines={numberOfLines} className={cn("font-rounded text-[21px] leading-7 text-outline", className)}>
        {children}
    </Text>
);
