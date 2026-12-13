import { pickOne } from "@/shared/utils";

const SUCCESS_TITLES = ["Muito bem!", "Excelente!", "Isso mesmo!", "Perfeito!", "Mandou bem!"];

const ALMOST_TITLES = ["Quase lá", "Foi por pouco", "Faltou pouco"];

export const getSuccessTitle = (): string => pickOne(SUCCESS_TITLES);

export const getAlmostTitle = (): string => pickOne(ALMOST_TITLES);
