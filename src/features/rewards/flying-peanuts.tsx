import { View } from "react-native";

import Animated, { type CSSAnimationKeyframes } from "react-native-reanimated";

import { ART } from "@/shared/art";
import { BundledImage } from "@/shared/components";

import { FLYING_PEANUT_COUNT, getPeanutLandingMs } from "./peanut-shower-timing";

export interface IPoint {
    x: number;
    y: number;
}

export interface IPeanutFlightPath {
    start: IPoint;
    end: IPoint;
}

interface IFlyingPeanutsProps {
    path: IPeanutFlightPath;
}

const PEANUT_SIZE = 44;
const BURST_MS = 280;
const FLIGHT_MS = 430;
const SHORT_BURST_DISTANCE = 52;
const LONG_BURST_DISTANCE = 84;
const PEANUT_ORDERS = Array.from({ length: FLYING_PEANUT_COUNT }, (_, index) => index);

/**
 * Place, around the start of the path, where a peanut stops after the burst.
 * Peanuts spread in a circle, alternating between a near and a far ring.
 */
const getBurstOffset = (order: number): IPoint => {
    const angle = (order / FLYING_PEANUT_COUNT) * 2 * Math.PI;
    const distance = order % 2 === 0 ? SHORT_BURST_DISTANCE : LONG_BURST_DISTANCE;
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance * 0.7 };
};

const buildPeanutFlight = (order: number, { start, end }: IPeanutFlightPath): CSSAnimationKeyframes => {
    const landingMs = getPeanutLandingMs(order);
    const toPercent = (elapsedMs: number) => `${(elapsedMs / landingMs) * 100}%` as const;
    const burst = getBurstOffset(order);
    const burstPlace = [{ translateX: burst.x }, { translateY: burst.y }];
    const tilt = `${(order % 2 === 0 ? 1 : -1) * 25}deg`;

    return {
        "0%": {
            opacity: 0,
            transform: [{ translateX: 0 }, { translateY: 0 }, { scale: 0.3 }, { rotate: "0deg" }],
            animationTimingFunction: "ease-out",
        },
        [toPercent(BURST_MS)]: {
            opacity: 1,
            transform: [...burstPlace, { scale: 1.1 }, { rotate: tilt }],
        },
        [toPercent(landingMs - FLIGHT_MS)]: {
            opacity: 1,
            transform: [...burstPlace, { scale: 1 }, { rotate: tilt }],
            animationTimingFunction: "ease-in",
        },
        "99%": { opacity: 1 },
        "100%": {
            opacity: 0,
            transform: [
                { translateX: end.x - start.x },
                { translateY: end.y - start.y },
                { scale: 0.9 },
                { rotate: "0deg" },
            ],
        },
    };
};

/**
 * Peanuts that burst out of the result card and fly, one by one, into the
 * peanut counter. Drawn over the result and never in the way of touches.
 *
 * @param path - Where they come from and where they land, inside the parent.
 */
export const FlyingPeanuts = ({ path }: IFlyingPeanutsProps) => (
    <View
        pointerEvents="none"
        className="absolute inset-0"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
    >
        {PEANUT_ORDERS.map((order) => (
            <Animated.View
                key={order}
                style={{
                    position: "absolute",
                    left: path.start.x - PEANUT_SIZE / 2,
                    top: path.start.y - PEANUT_SIZE / 2,
                    width: PEANUT_SIZE,
                    height: PEANUT_SIZE,
                    animationName: buildPeanutFlight(order, path),
                    animationDuration: getPeanutLandingMs(order),
                    animationFillMode: "both",
                }}
            >
                <BundledImage
                    source={ART.peanut}
                    style={{ width: PEANUT_SIZE, height: PEANUT_SIZE }}
                    contentFit="contain"
                    accessible={false}
                />
            </Animated.View>
        ))}
    </View>
);
