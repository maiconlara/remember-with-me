const WEEKDAY_NAMES = [
    "domingo",
    "segunda-feira",
    "terça-feira",
    "quarta-feira",
    "quinta-feira",
    "sexta-feira",
    "sábado",
];

const WEEKDAY_INITIALS = ["D", "S", "T", "Q", "Q", "S", "S"];

const MONTH_NAMES = [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
];

export const DAY_IN_MS = 24 * 60 * 60 * 1000;

const padTwoDigits = (value: number) => String(value).padStart(2, "0");

/**
 * Builds the local calendar key used to group progress by day.
 *
 * @param date - Date to convert.
 * @returns Key in the `YYYY-MM-DD` format, in the device time zone.
 */
export const toDateKey = (date: Date): string =>
    `${date.getFullYear()}-${padTwoDigits(date.getMonth() + 1)}-${padTwoDigits(date.getDate())}`;

export const fromDateKey = (dateKey: string): Date => {
    const [year, month, day] = dateKey.split("-").map(Number);
    return new Date(year, month - 1, day);
};

/**
 * Lists the date keys of the last days, oldest first, ending today.
 *
 * @param dayCount - How many days to include.
 * @param today - Reference date, injected to keep the function deterministic.
 */
export const getLastDateKeys = (dayCount: number, today: Date): string[] =>
    Array.from({ length: dayCount }, (_, index) => {
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (dayCount - 1 - index));
        return toDateKey(date);
    });

export const formatLongDate = (date: Date): string =>
    `${WEEKDAY_NAMES[date.getDay()]}, ${date.getDate()} de ${MONTH_NAMES[date.getMonth()]}`;

export const formatShortDate = (date: Date): string =>
    `${padTwoDigits(date.getDate())}/${padTwoDigits(date.getMonth() + 1)}`;

export const getWeekdayInitial = (date: Date): string => WEEKDAY_INITIALS[date.getDay()];

export const getGreetingForHour = (hour: number): string => {
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
};
