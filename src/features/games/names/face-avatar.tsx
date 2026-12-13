import { memo, useId } from "react";

import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path, Rect } from "react-native-svg";

import { GRAY_HAIR_COLORS, type IFaceTraits, type THairStyle } from "./face-traits";

interface IFaceAvatarProps {
    traits: IFaceTraits;
    size: number;
}

const EYE_COLOR = "#2B2220";
const MOUTH_COLOR = "#8A3B2E";
const GLASSES_COLOR = "#2B2B2B";
const EARRING_COLOR = "#D8A93C";
const LIGHT_EYEBROW_COLOR = "#8A847C";

const BACK_HAIR_PATHS: Partial<Record<THairStyle, string>> = {
    long: "M28 42 C28 22 38 15 50 15 C62 15 72 22 72 42 L75 80 C66 85 34 85 25 80 Z",
    bob: "M27 44 C27 22 38 15 50 15 C62 15 73 22 73 44 L73 63 C66 66 34 66 27 63 Z",
};

const FRONT_HAIR_PATHS: Record<THairStyle, string[]> = {
    short: ["M30 45 C29 27 38 19 50 19 C62 19 71 27 70 45 C68 35 61 30 50 30 C39 30 32 35 30 45 Z"],
    sidePart: ["M30 45 C29 26 39 18 51 18 C63 18 71 26 70 43 C66 34 58 29 45 31 C39 32 33 37 30 45 Z"],
    buzz: ["M31 40 C31 28 39 21 50 21 C61 21 69 28 69 40 C65 32 58 28 50 28 C42 28 35 32 31 40 Z"],
    bald: ["M31 49 C30 42 31 37 33 34 L35 49 Z", "M69 49 C70 42 69 37 67 34 L65 49 Z"],
    curly: ["M30 45 C29 28 38 21 50 21 C62 21 71 28 70 45 C68 36 61 31 50 31 C39 31 32 36 30 45 Z"],
    long: ["M30 43 C30 25 39 18 50 18 C61 18 70 25 70 43 C66 33 57 27 46 29 C39 31 33 36 30 43 Z"],
    bob: ["M30 42 C30 24 39 17 50 17 C61 17 70 24 70 42 C70 36 64 31 50 31 C36 31 30 36 30 42 Z"],
    bun: ["M30 44 C29 26 38 19 50 19 C62 19 71 26 70 44 C67 34 60 29 50 29 C40 29 33 34 30 44 Z"],
    pixie: ["M30 47 C28 26 38 17 51 17 C64 17 72 27 70 45 C67 34 60 28 50 29 C42 30 36 34 33 41 C32 43 31 45 30 47 Z"],
};

const CURLY_TOP_CIRCLES = [
    { cx: 34, cy: 34, r: 7 },
    { cx: 40, cy: 26, r: 7.5 },
    { cx: 50, cy: 22, r: 8 },
    { cx: 60, cy: 26, r: 7.5 },
    { cx: 66, cy: 34, r: 7 },
];

/**
 * Flat illustrated face drawn from random traits, so the names game never
 * needs anyone to register real photos.
 */
export const FaceAvatar = memo(({ traits, size }: IFaceAvatarProps) => {
    const clipId = `face-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
    const { skinTone, hairStyle, hairColor, facialHair, hasGlasses, hasEarrings, shirtColor, backgroundColor } = traits;

    const backHairPath = BACK_HAIR_PATHS[hairStyle];
    const eyebrowColor = GRAY_HAIR_COLORS.includes(hairColor) ? LIGHT_EYEBROW_COLOR : hairColor;

    return (
        <Svg width={size} height={size} viewBox="13 7 74 74">
            <Defs>
                <ClipPath id={clipId}>
                    <Circle cx={50} cy={44} r={37} />
                </ClipPath>
            </Defs>

            <G clipPath={`url(#${clipId})`}>
                <Rect x={0} y={0} width={100} height={100} fill={backgroundColor} />

                {backHairPath ? <Path d={backHairPath} fill={hairColor} /> : null}
                {hairStyle === "bun" ? <Circle cx={50} cy={15} r={9} fill={hairColor} /> : null}

                <Path d="M43 58 H57 V72 A7 4 0 0 1 43 72 Z" fill={skinTone.shade} />
                <Path d="M12 104 C13 84 30 74 50 74 C70 74 87 84 88 104 Z" fill={shirtColor} />
                <Path d="M43 74.5 L50 83 L57 74.5 Z" fill={skinTone.shade} />

                <Ellipse cx={31} cy={46} rx={3.5} ry={5.5} fill={skinTone.shade} />
                <Ellipse cx={69} cy={46} rx={3.5} ry={5.5} fill={skinTone.shade} />
                <Ellipse cx={50} cy={44} rx={19} ry={22} fill={skinTone.base} />

                {FRONT_HAIR_PATHS[hairStyle].map((hairPath) => (
                    <Path key={hairPath} d={hairPath} fill={hairColor} />
                ))}
                {hairStyle === "curly"
                    ? CURLY_TOP_CIRCLES.map((circle) => (
                          <Circle key={`${circle.cx}-${circle.cy}`} {...circle} fill={hairColor} />
                      ))
                    : null}

                {facialHair === "beard" ? (
                    <Path
                        d="M31 47 C31 60 38 69 50 69 C62 69 69 60 69 47 C67 56 62 61 56 62 Q50 60 44 62 C38 61 33 56 31 47 Z"
                        fill={hairColor}
                    />
                ) : null}

                <Path
                    d="M39 39 Q43 37 47 39"
                    stroke={eyebrowColor}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    fill="none"
                />
                <Path
                    d="M53 39 Q57 37 61 39"
                    stroke={eyebrowColor}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    fill="none"
                />
                <Circle cx={43} cy={45} r={2.3} fill={EYE_COLOR} />
                <Circle cx={57} cy={45} r={2.3} fill={EYE_COLOR} />
                <Path
                    d="M50 47 Q48.5 52 50.5 53"
                    stroke={skinTone.shade}
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    fill="none"
                />

                {facialHair === "mustache" || facialHair === "beard" ? (
                    <Path d="M43.5 56 Q47 53.5 50 55 Q53 53.5 56.5 56 Q50 57.5 43.5 56 Z" fill={hairColor} />
                ) : null}
                <Path
                    d="M44.5 58.5 Q50 62 55.5 58.5"
                    stroke={MOUTH_COLOR}
                    strokeWidth={2}
                    strokeLinecap="round"
                    fill="none"
                />

                {hasGlasses ? (
                    <G stroke={GLASSES_COLOR} strokeWidth={1.6} fill="none">
                        <Circle cx={43} cy={45} r={5.5} />
                        <Circle cx={57} cy={45} r={5.5} />
                        <Path d="M48.5 45 L51.5 45" />
                        <Path d="M37.5 44 L32 43" />
                        <Path d="M62.5 44 L68 43" />
                    </G>
                ) : null}

                {hasEarrings ? (
                    <>
                        <Circle cx={31} cy={52.5} r={1.9} fill={EARRING_COLOR} />
                        <Circle cx={69} cy={52.5} r={1.9} fill={EARRING_COLOR} />
                    </>
                ) : null}
            </G>
        </Svg>
    );
});

FaceAvatar.displayName = "FaceAvatar";
