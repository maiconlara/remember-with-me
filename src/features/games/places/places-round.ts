import { pickRandom, shuffle } from "@/shared/utils";

import { PLACES_LEVELS } from "./places-levels";
import { type IPlacesObject, PLACES_OBJECTS } from "./places-objects";

export interface IPlacedObject {
    object: IPlacesObject;
    cellIndex: number;
}

export interface IPlacesRound {
    level: number;
    columns: number;
    cells: (IPlacesObject | null)[];
    questions: IPlacedObject[];
}

/**
 * Hides random objects in random drawers and sets the order in which she
 * will be asked about them.
 *
 * @param level - Difficulty level, starting at 1.
 */
export const buildPlacesRound = (level: number): IPlacesRound => {
    const { columns, rows, objectCount } = PLACES_LEVELS[level - 1];
    const cellCount = columns * rows;
    const objects = pickRandom(PLACES_OBJECTS, objectCount);
    const cellIndexes = pickRandom(
        Array.from({ length: cellCount }, (_, index) => index),
        objectCount,
    );

    const placedObjects = objects.map((object, index) => ({ object, cellIndex: cellIndexes[index] }));
    const cells = Array.from(
        { length: cellCount },
        (_, cellIndex) => placedObjects.find((placed) => placed.cellIndex === cellIndex)?.object ?? null,
    );

    return { level, columns, cells, questions: shuffle(placedObjects) };
};
