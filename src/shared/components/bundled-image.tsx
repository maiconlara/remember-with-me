import { useMemo } from "react";

import { Image, type ImageProps } from "expo-image";

import { getReadyImage } from "@/lib";

/**
 * Image of a file shipped with the app. It uses the copy already open in
 * memory when there is one and shows up without any fade, so screens never
 * wait on their art. It stays with the copy it started with, since changing
 * it while on screen would draw the same picture again.
 */
export const BundledImage = ({ source, ...imageProps }: ImageProps) => {
    const steadySource = useMemo(
        () => (typeof source === "number" ? (getReadyImage(source) ?? source) : source),
        [source],
    );

    return <Image source={steadySource} cachePolicy="memory-disk" transition={0} {...imageProps} />;
};
