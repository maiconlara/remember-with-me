import type { TArtName } from "@/shared/art";

import { NAMES_LEVELS } from "../names/names-levels";
import { PAIRS_LEVELS } from "../pairs/pairs-levels";
import { PHONE_LEVELS } from "../phone/phone-levels";
import { SHOPPING_LEVELS } from "../shopping/shopping-levels";

export const GAME_ORDER: TGameId[] = ["names", "shopping", "phone", "pairs"];

type TGamePathname = "/games/names" | "/games/shopping" | "/games/phone" | "/games/pairs";

/**
 * What earns three, two and one star in a game, shown under the level picker.
 */
interface IStarGoals {
    perfect: string;
    almostPerfect: string;
    finished: string;
}

interface IGameCatalogEntry {
    title: string;
    description: string;
    cover: TArtName;
    howToPlaySteps: string[];
    starGoals: IStarGoals;
    pathname: TGamePathname;
    maxLevel: number;
    progressMetricTitle: string;
    formatMeasure: (measure: number) => string;
    formatRecord: (measure: number) => string;
}

const pluralize = (count: number, singular: string, plural: string) => `${count} ${count === 1 ? singular : plural}`;

export const GAME_CATALOG: Record<TGameId, IGameCatalogEntry> = {
    names: {
        title: "Nomes e rostos",
        description: "Decorar o nome de cada pessoa",
        cover: "coverNames",
        howToPlaySteps: [
            "Veja as pessoas e o nome de cada uma.",
            "Quando tiver decorado, toque em Já decorei.",
            "Depois, escolha o nome certo de cada rosto.",
        ],
        starGoals: {
            perfect: "Acertar todos os nomes",
            almostPerfect: "Errar só um nome",
            finished: "Terminar a rodada",
        },
        pathname: "/games/names",
        maxLevel: NAMES_LEVELS.length,
        progressMetricTitle: "Nomes lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "nome", "nomes"),
        formatRecord: (measure) => `Lembrou ${pluralize(measure, "nome", "nomes")} de uma vez`,
    },
    shopping: {
        title: "Lista de compras",
        description: "Lembrar o que estava na lista",
        cover: "coverShopping",
        howToPlaySteps: [
            "Leia a lista de compras com calma.",
            "Quando tiver guardado, toque em Já decorei.",
            "Depois, toque em tudo o que estava na lista.",
        ],
        starGoals: {
            perfect: "Lembrar tudo sem errar",
            almostPerfect: "Esquecer ou errar só um item",
            finished: "Terminar a rodada",
        },
        pathname: "/games/shopping",
        maxLevel: SHOPPING_LEVELS.length,
        progressMetricTitle: "Itens lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "item", "itens"),
        formatRecord: (measure) => `Lembrou ${pluralize(measure, "item", "itens")} da lista`,
    },
    phone: {
        title: "Número de telefone",
        description: "Guardar um número e digitar",
        cover: "coverPhone",
        howToPlaySteps: [
            "Um número aparece por alguns segundos.",
            "Guarde de cabeça, sem anotar.",
            "Depois, digite o número no teclado.",
        ],
        starGoals: {
            perfect: "Acertar o número todo",
            almostPerfect: "Errar só um dígito",
            finished: "Terminar a rodada",
        },
        pathname: "/games/phone",
        maxLevel: PHONE_LEVELS.length,
        progressMetricTitle: "Maior número lembrado",
        formatMeasure: (measure) => pluralize(measure, "dígito", "dígitos"),
        formatRecord: (measure) => `Lembrou um número de ${pluralize(measure, "dígito", "dígitos")}`,
    },
    pairs: {
        title: "Jogo da memória",
        description: "Achar os pares de figuras iguais",
        cover: "coverPairs",
        howToPlaySteps: [
            "As cartas começam viradas para baixo.",
            "Toque em duas cartas para ver as figuras.",
            "Se forem iguais, ficam abertas. Ache todos os pares.",
        ],
        starGoals: {
            perfect: "Achar tudo dentro da meta de tentativas",
            almostPerfect: "Passar um pouco da meta",
            finished: "Achar todos os pares",
        },
        pathname: "/games/pairs",
        maxLevel: PAIRS_LEVELS.length,
        progressMetricTitle: "Pares achados dentro da meta",
        formatMeasure: (measure) => pluralize(measure, "par", "pares"),
        formatRecord: (measure) => `Completou um jogo de ${pluralize(measure, "par", "pares")}`,
    },
};
