import { Image, type ImageProps } from "expo-image";

import { getReadyImage } from "@/lib";

/**
 * Image of a file shipped with the app. It uses the copy already open in
 * memory when there is one and shows up without any fade, so screens never
 * wait on their art.
 */
export const BundledImage = ({ source, ...imageProps }: ImageProps) => (
    <Image
        source={typeof source === "number" ? (getReadyImage(source) ?? source) : source}
        cachePolicy="memory-disk"
        transition={0}
        {...imageProps}
    />
);
