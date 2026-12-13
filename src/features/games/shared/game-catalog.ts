import { LayoutGrid, type LucideIcon, Phone, ScanFace, ShoppingBasket } from "lucide-react-native";

export const GAME_ORDER: TGameId[] = ["names", "shopping", "phone", "pairs"];

type TGamePathname = "/games/names" | "/games/shopping" | "/games/phone" | "/games/pairs";

interface IGameCatalogEntry {
    title: string;
    description: string;
    icon: LucideIcon;
    howToPlaySteps: string[];
    pathname: TGamePathname;
    progressMetricTitle: string;
    formatMeasure: (measure: number) => string;
}

const pluralize = (count: number, singular: string, plural: string) => `${count} ${count === 1 ? singular : plural}`;

export const GAME_CATALOG: Record<TGameId, IGameCatalogEntry> = {
    names: {
        title: "Nomes e rostos",
        description: "Decorar o nome de cada pessoa",
        icon: ScanFace,
        howToPlaySteps: [
            "Veja as pessoas e o nome de cada uma.",
            "Quando tiver decorado, toque em Já decorei.",
            "Depois, escolha o nome certo de cada rosto.",
        ],
        pathname: "/games/names",
        progressMetricTitle: "Nomes lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "nome", "nomes"),
    },
    shopping: {
        title: "Lista de compras",
        description: "Lembrar o que estava na lista",
        icon: ShoppingBasket,
        howToPlaySteps: [
            "Leia a lista de compras com calma.",
            "Quando tiver guardado, toque em Já decorei.",
            "Depois, toque em tudo o que estava na lista.",
        ],
        pathname: "/games/shopping",
        progressMetricTitle: "Itens lembrados de uma vez",
        formatMeasure: (measure) => pluralize(measure, "item", "itens"),
    },
    phone: {
        title: "Número de telefone",
        description: "Guardar um número e digitar",
        icon: Phone,
        howToPlaySteps: [
            "Um número aparece por alguns segundos.",
            "Guarde de cabeça, sem anotar.",
            "Depois, digite o número no teclado.",
        ],
        pathname: "/games/phone",
        progressMetricTitle: "Maior número lembrado",
        formatMeasure: (measure) => pluralize(measure, "dígito", "dígitos"),
    },
    pairs: {
        title: "Jogo da memória",
        description: "Achar os pares de figuras iguais",
        icon: LayoutGrid,
        howToPlaySteps: [
            "As cartas começam viradas para baixo.",
            "Toque em duas cartas para ver as figuras.",
            "Se forem iguais, ficam abertas. Ache todos os pares.",
        ],
        pathname: "/games/pairs",
        progressMetricTitle: "Pares achados dentro da meta",
        formatMeasure: (measure) => pluralize(measure, "par", "pares"),
    },
};
