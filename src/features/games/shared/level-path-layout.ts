interface IGetLevelPathLayoutParams {
    levelCount: number;
    availableWidth: number;
    availableHeight: number;
}

export interface ILevelPathPoint {
    x: number;
    y: number;
    isWalkingRight: boolean;
}

export interface ILevelPathLayout {
    width: number;
    height: number;
    unit: number;
    points: ILevelPathPoint[];
    trail: string;
}

const LEVELS_PER_ROW = 3;
const PATH_WIDTH = 358;
const COLUMN_SPACING = 119;
const ROW_SPACING = 122;
const TURN_REACH = 42;
const TURN_RADIUS = 46;
const SPACE_ABOVE = 96;
const SPACE_BELOW = 68;
const MIN_UNIT = 0.72;
const MAX_UNIT = 1.5;
const MAX_ROW_STRETCH = 1.3;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Column of a level counted from the middle one, from -1 to 1. Rows take turns
 * between going to the right and to the left, and a level alone in the last
 * row stays in the middle.
 */
const getColumnFromMiddle = (levelIndex: number, levelCount: number): number => {
    const row = Math.floor(levelIndex / LEVELS_PER_ROW);
    const isAloneInRow = levelCount - row * LEVELS_PER_ROW === 1;
    if (isAloneInRow) return 0;

    const columnFromMiddle = (levelIndex % LEVELS_PER_ROW) - 1;
    return row % 2 === 0 ? columnFromMiddle : -columnFromMiddle;
};

const buildTurn = (from: ILevelPathPoint, to: ILevelPathPoint, unit: number): string => {
    const side = from.isWalkingRight ? 1 : -1;
    const outerX = from.x + side * TURN_REACH * unit;
    const radius = Math.min(TURN_RADIUS * unit, (from.y - to.y) / 2);

    return [
        `H${outerX - side * radius}`,
        `Q${outerX} ${from.y} ${outerX} ${from.y - radius}`,
        `V${to.y + radius}`,
        `Q${outerX} ${to.y} ${outerX - side * radius} ${to.y}`,
        `H${to.x}`,
    ].join("");
};

const buildTrail = (points: ILevelPathPoint[], unit: number): string =>
    points
        .map((point, index) => {
            const previousPoint = points[index - 1];
            if (!previousPoint) return `M${point.x} ${point.y}`;
            return previousPoint.y === point.y ? `H${point.x}` : buildTurn(previousPoint, point, unit);
        })
        .join("");

/**
 * Lays out the path of the levels, which climbs from the bottom of the screen
 * in rows of three, going from one side to the other. Everything grows or
 * shrinks together to fill the space, down to stones still easy to tap; below
 * that the screen scrolls.
 *
 * @returns Size of the drawing, the multiplier of its measures, where the
 *          middle of each level goes and the trail that joins them as an SVG path.
 */
export const getLevelPathLayout = ({
    levelCount,
    availableWidth,
    availableHeight,
}: IGetLevelPathLayoutParams): ILevelPathLayout => {
    const rowCount = Math.ceil(levelCount / LEVELS_PER_ROW);
    const naturalHeight = SPACE_ABOVE + SPACE_BELOW + (rowCount - 1) * ROW_SPACING;

    const unit = clamp(Math.min(availableHeight / naturalHeight, availableWidth / PATH_WIDTH), MIN_UNIT, MAX_UNIT);
    const rowSpacing = clamp(
        (availableHeight - (SPACE_ABOVE + SPACE_BELOW) * unit) / (rowCount - 1),
        ROW_SPACING * unit,
        ROW_SPACING * unit * MAX_ROW_STRETCH,
    );

    const width = PATH_WIDTH * unit;
    const height = (SPACE_ABOVE + SPACE_BELOW) * unit + (rowCount - 1) * rowSpacing;

    const points = Array.from({ length: levelCount }, (_, levelIndex) => {
        const row = Math.floor(levelIndex / LEVELS_PER_ROW);

        return {
            x: width / 2 + getColumnFromMiddle(levelIndex, levelCount) * COLUMN_SPACING * unit,
            y: height - SPACE_BELOW * unit - row * rowSpacing,
            isWalkingRight: row % 2 === 0,
        };
    });

    return { width, height, unit, points, trail: buildTrail(points, unit) };
};
