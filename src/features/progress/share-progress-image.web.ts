import type { HostInstance } from "react-native";

import renderElementToCanvas from "html2canvas-pro";

import { SHARE_IMAGE_HEIGHT, SHARE_IMAGE_WIDTH, type TShareImageResult } from "./share-image-format";

const SHARE_FILE_NAME = "lembra-comigo-minha-semana.png";
const SHARE_TEXT = "Treine sua memória também: jogue Lembra Comigo!";

const convertCanvasToPngBlob = (canvas: HTMLCanvasElement) =>
    new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not create the PNG."))), "image/png");
    });

/**
 * The capture library re-adds the page styles at the end of the cloned body,
 * which puts the React Native Web base rules after the app classes and
 * resets colors, fonts and layout. Appends the page rules once more, in page
 * order, so the card is drawn exactly as it shows on screen.
 *
 * @param clonedDocument - Copy of the page made by the capture library.
 */
const copyPageStylesInto = (clonedDocument: Document) => {
    const pageCssText = Array.from(document.styleSheets)
        .flatMap((styleSheet) => {
            try {
                return Array.from(styleSheet.cssRules, (cssRule) => cssRule.cssText);
            } catch {
                return [];
            }
        })
        .join("\n");

    const clonedStyle = clonedDocument.createElement("style");
    clonedStyle.textContent = pageCssText;
    clonedDocument.body.appendChild(clonedStyle);
};

const resizeCanvas = (sourceCanvas: HTMLCanvasElement, width: number, height: number) => {
    if (sourceCanvas.width === width && sourceCanvas.height === height) return sourceCanvas;

    const resizedCanvas = document.createElement("canvas");
    resizedCanvas.width = width;
    resizedCanvas.height = height;
    resizedCanvas.getContext("2d")?.drawImage(sourceCanvas, 0, 0, width, height);
    return resizedCanvas;
};

const downloadFile = (file: File) => {
    const fileUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = fileUrl;
    downloadLink.download = file.name;
    downloadLink.click();
    URL.revokeObjectURL(fileUrl);
};

/**
 * Draws the share card into a 1080x1920 PNG (Stories and Status size). Opens the browser share sheet
 * when it accepts files (phones), and downloads the image otherwise.
 *
 * @param cardView - The rendered share card (a DOM element on web).
 * @returns How the image left the app.
 */
export const shareProgressImage = async (cardView: HostInstance): Promise<TShareImageResult> => {
    if (!(cardView instanceof HTMLElement)) {
        throw new Error("The share card is not rendered.");
    }

    const renderedCanvas = await renderElementToCanvas(cardView, {
        scale: SHARE_IMAGE_WIDTH / cardView.offsetWidth,
        useCORS: true,
        backgroundColor: null,
        logging: false,
        onclone: copyPageStylesInto,
    });
    const imageCanvas = resizeCanvas(renderedCanvas, SHARE_IMAGE_WIDTH, SHARE_IMAGE_HEIGHT);
    const imageFile = new File([await convertCanvasToPngBlob(imageCanvas)], SHARE_FILE_NAME, { type: "image/png" });

    if (navigator.canShare?.({ files: [imageFile] })) {
        try {
            await navigator.share({ files: [imageFile], text: SHARE_TEXT });
            return "shared";
        } catch (shareError) {
            if (shareError instanceof DOMException && shareError.name === "AbortError") return "cancelled";
            throw shareError;
        }
    }

    downloadFile(imageFile);
    return "downloaded";
};
