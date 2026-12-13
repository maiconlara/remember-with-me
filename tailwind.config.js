/** @type {import('tailwindcss').Config} */
const theme = {
    fontFamily: {
        sans: ["PlusJakartaSans_400Regular"],
        medium: ["PlusJakartaSans_500Medium"],
        semibold: ["PlusJakartaSans_600SemiBold"],
        bold: ["PlusJakartaSans_700Bold"],
        display: ["PlusJakartaSans_800ExtraBold"],
    },
    colors: {
        white: "#FFFFFF",
        transparent: "transparent",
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
        sunny: { DEFAULT: "#FFC83D", edge: "#D99A00" },
        game: {
            names: { DEFAULT: "#DBE6FB", edge: "#AFC5EE" },
            shopping: { DEFAULT: "#DDF1D5", edge: "#AFD8A0" },
            phone: { DEFAULT: "#FFEDBF", edge: "#EDCB6E" },
            pairs: { DEFAULT: "#ECE2FD", edge: "#C9B3F0" },
        },
    },
};

module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}"],
    darkMode: "class",
    theme: {
        extend: {
            ...theme,
        },
    },
    plugins: [],
    presets: [require("nativewind/preset")],
};
