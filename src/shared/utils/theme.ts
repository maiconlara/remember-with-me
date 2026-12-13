import type { TextStyle, ViewStyle } from "react-native";

/**
 * Eisenfer palette mirrored from `tailwind.config.js`, for values consumed
 * through JavaScript (icon colors, SVG drawings, native shadows).
 */
export const colors = {
    primary: {
        50: "#ECEDF7",
        100: "#D5D8EF",
        200: "#AAB0DE",
        300: "#7C84C6",
        400: "#4F58AC",
        500: "#2E3592",
        600: "#282E81",
        700: "#20266A",
        800: "#181C4D",
        900: "#0F1233",
    },
    accent: "#2E3592",
    ink: {
        DEFAULT: "#1A1A18",
        soft: "#5A5A52",
        muted: "#6E6E64",
    },
    background: "#F2F0EB",
    surface: "#FFFFFF",
    cream: "#E8E4DC",
    line: "#D8D4CC",
    dock: "#1A1A18",
    green: { 200: "#E8F4E8", 300: "#5C9A5C", 400: "#2D6A2D", 500: "#1F4D1F" },
    yellow: { 200: "#FDF6E3", 300: "#D8A93C", 400: "#8F6300" },
    blue: { 200: "#E8F0FB", 300: "#5E86C4", 400: "#1A4D8F" },
    red: { 200: "#FDECEA", 300: "#D14B3C", 400: "#C0392B", 500: "#9E2A1E" },
    purple: { 200: "#F0E8FF", 300: "#9B6FD0", 400: "#5B2D8F" },
    sunny: "#FFC83D",
    brick: "#E2561F",
    leaf: "#43A047",
    sky: "#2B8BC6",
    jade: { DEFAULT: "#3A9D89", deep: "#1F6B5B", soft: "#E3F2EE" },
    outline: "#4A2511",
};

export const shadows = {
    card: {
        shadowColor: colors.ink.DEFAULT,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.06,
        shadowRadius: 14,
        elevation: 2,
    },
    floating: {
        shadowColor: colors.primary[900],
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 24,
        elevation: 8,
    },
    dock: {
        shadowColor: colors.ink.DEFAULT,
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
        elevation: 12,
    },
} satisfies Record<string, ViewStyle>;

export const tabularNums: TextStyle = { fontVariant: ["tabular-nums"] };

export const cartoonLabelShadow: TextStyle = {
    textShadowColor: "rgba(74, 37, 17, 0.4)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 0,
};
