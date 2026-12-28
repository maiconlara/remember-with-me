const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

/** Same base size the browser uses, so phones show the texts and gaps as designed. */
const BASE_FONT_SIZE = 16;

module.exports = withNativeWind(config, { input: "./src/app/globals.css", inlineRem: BASE_FONT_SIZE });
