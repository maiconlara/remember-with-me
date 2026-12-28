import type { TArtName, TSceneName } from "@/shared/art";

import { NAMES_LEVELS } from "../names/names-levels";
import { PAIRS_LEVELS } from "../pairs/pairs-levels";
import { PHONE_LEVELS } from "../phone/phone-levels";
import { SHOPPING_LEVELS } from "../shopping/shopping-levels";

export const GAME_ORDER: TGameId[] = ["names", "shopping", "phone", "pairs"];

type TGamePathname = "/games/names" | "/games/shopping" | "/games/phone" | "/games/pairs";

/** Sentence about a record, split around its amount so it can stand out. */
interface IRecordSentence {
    beforeAmount: string;
    afterAmount: string;
}

interface IGameCatalogEntry {
    title: string;
    cover: TArtName;
    scene: TSceneName;
    howToPlaySteps: readonly string[];
    pathname: TGamePathname;
    maxLevel: number;
    describeLevel: (level: number) => string;
    describePerfectRound: (level: number) => string;
    formatMeasure: (measure: number) => string;
    recordSentence: IRecordSentence;
}

const pluralize = (count: number, singular: string, plural: string) => `${count} ${count === 1 ? singular : plural}`;

const formatNames = (count: number) => pluralize(count, "nome", "nomes");
const formatItems = (count: number) => pluralize(count, "item", "itens");
const formatDigits = (count: number) => pluralize(count, "número", "números");
const formatPairs = (count: number) => pluralize(count, "par", "pares");

/**
 * What the screens need to know about each game: names, art, rules and how to
 * say its amounts.
 */
export const GAME_CATALOG: Record<TGameId, IGameCatalogEntry> = {
    names: {
        title: "Nomes e rostos",
        cover: "coverNames",
        scene: "sceneNames",
        howToPlaySteps: ["Veja o rosto e o nome de cada pessoa.", "Os nomes somem.", "Toque no nome certo."],
        pathname: "/games/names",
        maxLevel: NAMES_LEVELS.length,
        describeLevel: (level) => formatNames(NAMES_LEVELS[level - 1].peopleCount),
        describePerfectRound: () => "Acerte todos os nomes",
        formatMeasure: formatNames,
        recordSentence: { beforeAmount: "Você lembrou", afterAmount: " de uma vez." },
    },
    shopping: {
        title: "Lista de compras",
        cover: "coverShopping",
        scene: "sceneShopping",
        howToPlaySteps: ["Leia a lista com calma.", "Memorize os itens.", "Toque no que estava nela."],
        pathname: "/games/shopping",
        maxLevel: SHOPPING_LEVELS.length,
        describeLevel: (level) => formatItems(SHOPPING_LEVELS[level - 1].listSize),
        describePerfectRound: () => "Lembre a lista toda, sem errar",
        formatMeasure: formatItems,
        recordSentence: { beforeAmount: "Você lembrou", afterAmount: " da lista." },
    },
    phone: {
        title: "Número de telefone",
        cover: "coverPhone",
        scene: "scenePhone",
        howToPlaySteps: ["Veja o número por alguns segundos.", "Memorize o número.", "Digite o número no teclado."],
        pathname: "/games/phone",
        maxLevel: PHONE_LEVELS.length,
        describeLevel: (level) => formatDigits(PHONE_LEVELS[level - 1].digitCount),
        describePerfectRound: () => "Acerte o número todo",
        formatMeasure: formatDigits,
        recordSentence: { beforeAmount: "Você lembrou um telefone de", afterAmount: "." },
    },
    pairs: {
        title: "Jogo da memória",
        cover: "coverPairs",
        scene: "scenePairs",
        howToPlaySteps: ["As cartas ficam viradas.", "Abra duas de cada vez.", "Ache os pares."],
        pathname: "/games/pairs",
        maxLevel: PAIRS_LEVELS.length,
        describeLevel: (level) => formatPairs(PAIRS_LEVELS[level - 1].pairCount),
        describePerfectRound: (level) => `Ache todos os pares em até ${PAIRS_LEVELS[level - 1].maxAttempts} jogadas`,
        formatMeasure: formatPairs,
        recordSentence: { beforeAmount: "Você completou um jogo de", afterAmount: "." },
    },
};
