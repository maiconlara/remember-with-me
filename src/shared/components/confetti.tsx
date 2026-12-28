import { View, useWindowDimensions } from "react-native";

import Animated, { type CSSAnimationKeyframes, useReducedMotion } from "react-native-reanimated";

import { colors } from "@/shared/utils";

interface IConfettiPiece {
    leftRatio: number;
    width: number;
    height: number;
    color: string;
    delayMs: number;
    fallMs: number;
    drift: number;
    turns: number;
}

const PIECE_COUNT = 30;
const PIECE_COLORS = [colors.sunny, colors.jade.DEFAULT, colors.brick, colors.sky, colors.purple[300]];
const START_ABOVE_SCREEN = 30;

/** Same value every time for the same piece, spread between 0 and 1. */
const getPieceVariation = (pieceIndex: number, factor: number): number => (pieceIndex * factor) % 1;

const CONFETTI_PIECES: readonly IConfettiPiece[] = Array.from({ length: PIECE_COUNT }, (_, pieceIndex) => ({
    leftRatio: getPieceVariation(pieceIndex, 0.618),
    width: 9 + getPieceVariation(pieceIndex, 0.37) * 6,
    height: 12 + getPieceVariation(pieceIndex, 0.71) * 8,
    color: PIECE_COLORS[pieceIndex % PIECE_COLORS.length],
    delayMs: getPieceVariation(pieceIndex, 0.43) * 700,
    fallMs: 2100 + getPieceVariation(pieceIndex, 0.29) * 1300,
    drift: (getPieceVariation(pieceIndex, 0.53) - 0.5) * 120,
    turns: pieceIndex % 2 === 0 ? 2 : -2,
}));

const buildFall = ({ drift, turns }: IConfettiPiece, screenHeight: number): CSSAnimationKeyframes => ({
    "0%": { transform: [{ translateY: -START_ABOVE_SCREEN }, { translateX: 0 }, { rotate: "0deg" }] },
    "100%": {
        transform: [
            { translateY: screenHeight + START_ABOVE_SCREEN },
            { translateX: drift },
            { rotate: `${turns * 360}deg` },
        ],
    },
});

/**
 * Colored paper that falls once over the whole screen, for a perfect round. It
 * never gets in the way of touches and stays away on phones set to reduce
 * motion.
 */
export const Confetti = () => {
    const { height } = useWindowDimensions();
    const isMotionReduced = useReducedMotion();

    if (isMotionReduced) return null;

    return (
        <View pointerEvents="none" className="absolute inset-0 overflow-hidden" aria-hidden>
            {CONFETTI_PIECES.map((piece, pieceIndex) => (
                <Animated.View
                    key={pieceIndex}
                    style={{
                        position: "absolute",
                        left: `${piece.leftRatio * 100}%`,
                        top: 0,
                        width: piece.width,
                        height: piece.height,
                        borderRadius: 3,
                        backgroundColor: piece.color,
                        animationName: buildFall(piece, height),
                        animationDuration: `${Math.round(piece.fallMs)}ms`,
                        animationDelay: `${Math.round(piece.delayMs)}ms`,
                        animationTimingFunction: "linear",
                        animationFillMode: "both",
                    }}
                />
            ))}
        </View>
    );
};
