import type { HostInstance } from "react-native";

import * as Sharing from "expo-sharing";

import { captureRef } from "react-native-view-shot";

import { SHARE_IMAGE_HEIGHT, SHARE_IMAGE_WIDTH, type TShareImageResult } from "./share-image-format";

/**
 * Turns the share card into a 1080x1920 PNG (Stories and Status size) and opens the phone's share
 * sheet (Instagram, WhatsApp, Facebook...).
 *
 * @param cardView - The rendered share card.
 * @returns How the image left the app.
 */
export const shareProgressImage = async (cardView: HostInstance): Promise<TShareImageResult> => {
    const imageUri = await captureRef(cardView, {
        format: "png",
        width: SHARE_IMAGE_WIDTH,
        height: SHARE_IMAGE_HEIGHT,
        result: "tmpfile",
    });

    await Sharing.shareAsync(imageUri, {
        mimeType: "image/png",
        UTI: "public.png",
        dialogTitle: "Compartilhar minha semana",
    });

    return "shared";
};
