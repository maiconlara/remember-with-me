export type TTextFont = "display" | "rounded" | "bold" | "semibold" | "counter";

const MEASURED_CHARACTERS =
    " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~ÁÀÂÃÉÊÍÓÔÕÚÜÇáàâãéêíóôõúüç…";

/**
 * Advance width of each character of `MEASURED_CHARACTERS`, as a fraction of
 * the font size, measured from the font files the game loads.
 */
const DYNA_PUFF_BOLD_WIDTHS: readonly number[] = [
    0.2, 0.247, 0.443, 0.745, 0.587, 0.724, 0.697, 0.224, 0.419, 0.409, 0.471, 0.514, 0.276, 0.434, 0.27, 0.518, 0.681,
    0.391, 0.538, 0.547, 0.605, 0.538, 0.588, 0.52, 0.631, 0.598, 0.27, 0.276, 0.456, 0.514, 0.456, 0.47, 0.939, 0.645,
    0.643, 0.658, 0.711, 0.578, 0.538, 0.713, 0.688, 0.328, 0.636, 0.634, 0.566, 0.756, 0.701, 0.771, 0.61, 0.781,
    0.673, 0.587, 0.608, 0.657, 0.645, 0.816, 0.743, 0.663, 0.607, 0.408, 0.518, 0.408, 0.439, 0.59, 0.348, 0.639,
    0.629, 0.563, 0.632, 0.644, 0.534, 0.632, 0.658, 0.285, 0.278, 0.619, 0.351, 0.934, 0.643, 0.644, 0.629, 0.656,
    0.487, 0.549, 0.554, 0.646, 0.593, 0.788, 0.65, 0.623, 0.592, 0.521, 0.368, 0.521, 0.532, 0.645, 0.645, 0.645,
    0.645, 0.578, 0.578, 0.335, 0.771, 0.771, 0.771, 0.657, 0.657, 0.658, 0.639, 0.639, 0.639, 0.639, 0.644, 0.644,
    0.275, 0.644, 0.644, 0.644, 0.646, 0.646, 0.563, 0.77,
];

const DYNA_PUFF_SEMIBOLD_WIDTHS: readonly number[] = [
    0.2, 0.246, 0.426, 0.74, 0.584, 0.717, 0.691, 0.214, 0.415, 0.403, 0.472, 0.5, 0.266, 0.429, 0.26, 0.516, 0.678,
    0.386, 0.536, 0.543, 0.599, 0.536, 0.586, 0.511, 0.626, 0.591, 0.26, 0.266, 0.455, 0.5, 0.455, 0.47, 0.939, 0.64,
    0.64, 0.656, 0.708, 0.577, 0.536, 0.711, 0.684, 0.321, 0.634, 0.631, 0.563, 0.751, 0.697, 0.766, 0.608, 0.781,
    0.667, 0.584, 0.605, 0.653, 0.642, 0.813, 0.736, 0.658, 0.604, 0.408, 0.516, 0.408, 0.44, 0.588, 0.342, 0.636,
    0.627, 0.561, 0.631, 0.641, 0.534, 0.631, 0.657, 0.285, 0.278, 0.614, 0.349, 0.928, 0.642, 0.64, 0.625, 0.652,
    0.484, 0.545, 0.548, 0.645, 0.59, 0.783, 0.645, 0.621, 0.588, 0.523, 0.35, 0.523, 0.516, 0.64, 0.64, 0.64, 0.64,
    0.577, 0.577, 0.327, 0.766, 0.766, 0.766, 0.653, 0.653, 0.656, 0.636, 0.636, 0.636, 0.636, 0.641, 0.641, 0.277,
    0.64, 0.64, 0.64, 0.645, 0.645, 0.561, 0.74,
];

const FREDOKA_BOLD_WIDTHS: readonly number[] = [
    0.235, 0.248, 0.399, 0.697, 0.442, 0.779, 0.696, 0.193, 0.357, 0.357, 0.468, 0.49, 0.223, 0.403, 0.22, 0.489, 0.565,
    0.379, 0.566, 0.565, 0.551, 0.493, 0.521, 0.522, 0.541, 0.521, 0.221, 0.22, 0.583, 0.445, 0.583, 0.476, 0.844,
    0.711, 0.609, 0.631, 0.655, 0.603, 0.613, 0.719, 0.65, 0.239, 0.531, 0.597, 0.569, 0.809, 0.67, 0.721, 0.595, 0.782,
    0.604, 0.542, 0.64, 0.675, 0.728, 0.947, 0.689, 0.638, 0.598, 0.324, 0.491, 0.324, 0.489, 0.768, 0.448, 0.557,
    0.554, 0.503, 0.554, 0.535, 0.419, 0.546, 0.563, 0.251, 0.234, 0.512, 0.311, 0.791, 0.566, 0.558, 0.541, 0.543,
    0.432, 0.457, 0.429, 0.568, 0.577, 0.737, 0.538, 0.576, 0.545, 0.354, 0.202, 0.354, 0.556, 0.711, 0.711, 0.711,
    0.711, 0.603, 0.603, 0.239, 0.721, 0.721, 0.721, 0.675, 0.675, 0.631, 0.557, 0.557, 0.557, 0.557, 0.535, 0.535,
    0.237, 0.558, 0.558, 0.558, 0.568, 0.568, 0.487, 0.803,
];

/** Same fonts of the `fontFamily` classes in `tailwind.config.js`. */
const CHARACTER_WIDTHS: Record<TTextFont, readonly number[]> = {
    display: DYNA_PUFF_BOLD_WIDTHS,
    rounded: DYNA_PUFF_SEMIBOLD_WIDTHS,
    bold: DYNA_PUFF_BOLD_WIDTHS,
    semibold: DYNA_PUFF_SEMIBOLD_WIDTHS,
    counter: FREDOKA_BOLD_WIDTHS,
};

const buildCharacterWidthMap = (widths: readonly number[]) =>
    new Map([...MEASURED_CHARACTERS].map((character, index) => [character, widths[index]]));

const CHARACTER_WIDTH_MAPS: Record<TTextFont, Map<string, number>> = {
    display: buildCharacterWidthMap(CHARACTER_WIDTHS.display),
    rounded: buildCharacterWidthMap(CHARACTER_WIDTHS.rounded),
    bold: buildCharacterWidthMap(CHARACTER_WIDTHS.bold),
    semibold: buildCharacterWidthMap(CHARACTER_WIDTHS.semibold),
    counter: buildCharacterWidthMap(CHARACTER_WIDTHS.counter),
};

const WIDEST_CHARACTER_WIDTHS: Record<TTextFont, number> = {
    display: Math.max(...CHARACTER_WIDTHS.display),
    rounded: Math.max(...CHARACTER_WIDTHS.rounded),
    bold: Math.max(...CHARACTER_WIDTHS.bold),
    semibold: Math.max(...CHARACTER_WIDTHS.semibold),
    counter: Math.max(...CHARACTER_WIDTHS.counter),
};

/**
 * Width of one character in a game font, as a fraction of the font size.
 * A character outside the measured set counts as the widest one.
 */
export const getCharacterWidth = (character: string, font: TTextFont): number =>
    CHARACTER_WIDTH_MAPS[font].get(character) ?? WIDEST_CHARACTER_WIDTHS[font];
