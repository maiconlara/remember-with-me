export interface IPhoneLevel {
    digitCount: number;
    viewMsPerDigit: number;
}

const BASE_VIEW_MS = 2000;

/**
 * Each level adds one digit, up to a full cell phone number with area code.
 * The last levels keep 11 digits and shorten the time the number stays visible.
 */
export const PHONE_LEVELS: IPhoneLevel[] = [
    { digitCount: 4, viewMsPerDigit: 900 },
    { digitCount: 5, viewMsPerDigit: 900 },
    { digitCount: 6, viewMsPerDigit: 900 },
    { digitCount: 7, viewMsPerDigit: 900 },
    { digitCount: 8, viewMsPerDigit: 900 },
    { digitCount: 9, viewMsPerDigit: 900 },
    { digitCount: 10, viewMsPerDigit: 900 },
    { digitCount: 11, viewMsPerDigit: 900 },
    { digitCount: 11, viewMsPerDigit: 650 },
    { digitCount: 11, viewMsPerDigit: 450 },
];

export const getPhoneViewMs = ({ digitCount, viewMsPerDigit }: IPhoneLevel): number =>
    BASE_VIEW_MS + digitCount * viewMsPerDigit;
