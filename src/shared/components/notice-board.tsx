import type { ReactNode } from "react";

import { WoodenFrame } from "./wooden-frame";

interface INoticeBoardProps {
    children: ReactNode;
}

/**
 * Wooden board with cream paper that holds a block of a screen, such as a
 * summary or an invitation.
 */
export const NoticeBoard = ({ children }: INoticeBoardProps) => (
    <WoodenFrame size="board" paperStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16, gap: 14 }}>
        {children}
    </WoodenFrame>
);
