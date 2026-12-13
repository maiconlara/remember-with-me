import type { TIllustrationName } from "@/shared/illustrations";

import { NAMES_LEVELS } from "../names/names-levels";
import { PAIRS_LEVELS } from "../pairs/pairs-levels";
import { PHONE_LEVELS } from "../phone/phone-levels";
import { SHOPPING_LEVELS } from "../shopping/shopping-levels";

export const GAME_ORDER: TGameId[] = ["names", "shopping", "phone", "pairs"];

type TGamePathname = "/games/names" | "/games/shopping" | "/games/phone" | "/games/pairs";

interface IGameCatalogEntry {
    title: string;
    shortTitle: string;
    description: string;
    illustration: TIllustrationName;
    faceClassName: string;
    edgeClassName: string;
    howToPlaySteps: string[];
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
        shortTitle: "Nomes",
        description: "Decorar o nome de cada pessoa",
        illustration: "olderWoman",
        faceClassName: "bg-game-names",
        edgeClassName: "bg-game-names-edge",
        howToPlaySteps: [
            "Veja as pessoas e o nome de cada uma.",
            "Quando tiver decorado, toque em Já decorei.",
            "Depois, escolha o nome certo de cada rosto.",
        ],
        pathname: "/games/names",
        maxLevel: NAMES_LEVELS.length,
        progressMetricTitle: "Nomes lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "nome", "nomes"),
        formatRecord: (measure) => `Lembrou ${pluralize(measure, "nome", "nomes")} de uma vez`,
    },
    shopping: {
        title: "Lista de compras",
        shortTitle: "Compras",
        description: "Lembrar o que estava na lista",
        illustration: "basket",
        faceClassName: "bg-game-shopping",
        edgeClassName: "bg-game-shopping-edge",
        howToPlaySteps: [
            "Leia a lista de compras com calma.",
            "Quando tiver guardado, toque em Já decorei.",
            "Depois, toque em tudo o que estava na lista.",
        ],
        pathname: "/games/shopping",
        maxLevel: SHOPPING_LEVELS.length,
        progressMetricTitle: "Itens lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "item", "itens"),
        formatRecord: (measure) => `Lembrou ${pluralize(measure, "item", "itens")} da lista`,
    },
    phone: {
        title: "Número de telefone",
        shortTitle: "Telefone",
        description: "Guardar um número e digitar",
        illustration: "telephone",
        faceClassName: "bg-game-phone",
        edgeClassName: "bg-game-phone-edge",
        howToPlaySteps: [
            "Um número aparece por alguns segundos.",
            "Guarde de cabeça, sem anotar.",
            "Depois, digite o número no teclado.",
        ],
        pathname: "/games/phone",
        maxLevel: PHONE_LEVELS.length,
        progressMetricTitle: "Maior número lembrado",
        formatMeasure: (measure) => pluralize(measure, "dígito", "dígitos"),
        formatRecord: (measure) => `Lembrou um número de ${pluralize(measure, "dígito", "dígitos")}`,
    },
    pairs: {
        title: "Jogo da memória",
        shortTitle: "Memória",
        description: "Achar os pares de figuras iguais",
        illustration: "joker",
        faceClassName: "bg-game-pairs",
        edgeClassName: "bg-game-pairs-edge",
        howToPlaySteps: [
            "As cartas começam viradas para baixo.",
            "Toque em duas cartas para ver as figuras.",
            "Se forem iguais, ficam abertas. Ache todos os pares.",
        ],
        pathname: "/games/pairs",
        maxLevel: PAIRS_LEVELS.length,
        progressMetricTitle: "Pares achados dentro da meta",
        formatMeasure: (measure) => pluralize(measure, "par", "pares"),
        formatRecord: (measure) => `Completou um jogo de ${pluralize(measure, "par", "pares")}`,
    },
};
