export interface IPlacesLevel {
    columns: number;
    rows: number;
    objectCount: number;
}

/**
 * Each level adds drawers or objects. The grid never goes past 3 columns,
 * so drawers keep a readable size on a phone.
 */
export const PLACES_LEVELS: IPlacesLevel[] = [
    { columns: 2, rows: 2, objectCount: 2 },
    { columns: 3, rows: 2, objectCount: 3 },
    { columns: 3, rows: 3, objectCount: 3 },
    { columns: 3, rows: 3, objectCount: 4 },
    { columns: 3, rows: 3, objectCount: 5 },
    { columns: 3, rows: 4, objectCount: 5 },
    { columns: 3, rows: 4, objectCount: 6 },
    { columns: 3, rows: 5, objectCount: 6 },
    { columns: 3, rows: 5, objectCount: 7 },
    { columns: 3, rows: 5, objectCount: 8 },
];
