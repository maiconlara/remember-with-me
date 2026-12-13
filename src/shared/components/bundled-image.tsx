import { Image, type ImageProps } from "expo-image";

/**
 * Image of a file shipped with the app. It stays cached in memory and shows
 * up without any fade, so screens never wait on their art.
 */
export const BundledImage = (props: ImageProps) => <Image cachePolicy="memory-disk" transition={0} {...props} />;
