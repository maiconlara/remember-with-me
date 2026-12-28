import { View, useWindowDimensions } from "react-native";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";

import { ArtPicture } from "@/shared/components";

import { MAX_STARS_PER_LEVEL } from "./level-progress";
import { STAR_FALL_MS, getStarLandingMs } from "./result-stars-timing";

interface IResultStarsProps {
    level: number;
    stars: number;
}

interface IStarPlace {
    size: number;
    tilt: string;
    lift: number;
}

const STAR_PLACES: readonly IStarPlace[] = [
    { size: 94, tilt: "-14deg", lift: 0 },
    { size: 118, tilt: "0deg", lift: 22 },
    { size: 94, tilt: "14deg", lift: 0 },
];

const SCREEN_HEIGHT_FOR_FULL_SIZE = 800;
const SCREEN_HEIGHT_FOR_SMALLEST_SIZE = 640;
const MIN_SIZE_RATIO = 0.6;
const STARS_OVERLAP = 6;
const BOUNCE_MS = 200;
const DROP_MS = STAR_FALL_MS + BOUNCE_MS;

const DROP_IN: CSSAnimationKeyframes = {
    "0%": { opacity: 0, transform: [{ translateY: -46 }, { scale: 2.1 }] },
    "25%": { opacity: 1 },
    "60%": { opacity: 1, transform: [{ translateY: 0 }, { scale: 0.86 }] },
    "80%": { transform: [{ translateY: 0 }, { scale: 1.1 }] },
    "100%": { opacity: 1, transform: [{ translateY: 0 }, { scale: 1 }] },
};

/**
 * Shrinks the stars little by little as the screen gets shorter, so what comes
 * under them still shows.
 */
const getStarSizeRatio = (screenHeight: number): number => {
    const shrinkRatio =
        (SCREEN_HEIGHT_FOR_FULL_SIZE - screenHeight) / (SCREEN_HEIGHT_FOR_FULL_SIZE - SCREEN_HEIGHT_FOR_SMALLEST_SIZE);

    return 1 - (1 - MIN_SIZE_RATIO) * Math.min(Math.max(shrinkRatio, 0), 1);
};

/**
 * The three big stars of a round result. The earned ones fall one by one over
 * their empty places. They get smaller on short screens.
 */
export const ResultStars = ({ level, stars }: IResultStarsProps) => {
    const { height: windowHeight } = useWindowDimensions();
    const isMotionReduced = useReducedMotion();
    const sizeRatio = getStarSizeRatio(windowHeight);

    return (
        <View
            className="flex-row items-end justify-center"
            accessible
            accessibilityLabel={`Fase ${level}: ${stars} de ${MAX_STARS_PER_LEVEL} estrelas nesta rodada`}
        >
            {STAR_PLACES.map(({ size, tilt, lift }, starIndex) => {
                const starSize = Math.round(size * sizeRatio);

                return (
                    <View
                        key={starIndex}
                        style={{
                            width: starSize,
                            height: starSize,
                            marginBottom: Math.round(lift * sizeRatio),
                            marginHorizontal: -STARS_OVERLAP / 2,
                            transform: [{ rotate: tilt }],
                        }}
                    >
                        <ArtPicture artName="emptyStar" size={starSize} />
                        {starIndex < stars ? (
                            <Animated.View
                                style={[
                                    { position: "absolute", left: 0, top: 0 },
                                    isMotionReduced
                                        ? null
                                        : {
                                              animationName: DROP_IN,
                                              animationDuration: `${DROP_MS}ms`,
                                              animationDelay: `${getStarLandingMs(starIndex) - STAR_FALL_MS}ms`,
                                              animationTimingFunction: "ease-in",
                                              animationFillMode: "both",
                                          },
                                ]}
                            >
                                <ArtPicture artName="star" size={starSize} />
                            </Animated.View>
                        ) : null}
                    </View>
                );
            })}
        </View>
    );
};
