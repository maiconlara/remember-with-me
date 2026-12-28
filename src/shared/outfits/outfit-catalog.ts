export type TOutfitSlot = "hat" | "glasses" | "neck";

/**
 * Picture of an accessory and how it fits the elephant.
 *
 * `aspectRatio` is the width of the picture over its height, `anchor` the
 * point of the picture that touches the elephant, as a share of its size, and
 * `widthRatio` its width compared with the head, the eyes or the neck of the
 * pose. `rise` moves it up (negative) or down, as a share of the same width.
 */
export interface IOutfitPicture {
    picture: number;
    aspectRatio: number;
    anchor: { x: number; y: number };
    widthRatio: number;
    rise: number;
}

/**
 * Accessory the elephant can wear. The ones that cost nothing already belong
 * to every player.
 *
 * `behindBody` is a second picture that shows behind the elephant, such as the
 * fabric of a cape, and `shelfPicture` shows the whole accessory in the shop
 * when `picture` is only a part of it.
 */
export interface IOutfitItem extends IOutfitPicture {
    id: string;
    slot: TOutfitSlot;
    name: string;
    price: number;
    behindBody?: IOutfitPicture;
    shelfPicture?: Pick<IOutfitPicture, "picture" | "aspectRatio">;
}

export const OUTFIT_ITEMS = [
    {
        id: "wool-beanie",
        slot: "hat",
        name: "Gorro de lã",
        price: 60,
        picture: require("../../assets/art/outfits/wool-beanie.webp"),
        aspectRatio: 1052 / 975,
        anchor: { x: 0.5, y: 0.835 },
        widthRatio: 0.93,
        rise: 0.024,
    },
    {
        id: "newsboy-cap",
        slot: "hat",
        name: "Boina",
        price: 80,
        picture: require("../../assets/art/outfits/newsboy-cap.webp"),
        aspectRatio: 520 / 330,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 1,
        rise: 0,
    },
    {
        id: "baseball-cap",
        slot: "hat",
        name: "Boné",
        price: 90,
        picture: require("../../assets/art/outfits/baseball-cap.webp"),
        aspectRatio: 1052 / 941,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 0.9,
        rise: -0.04,
    },
    {
        id: "rain-hat",
        slot: "hat",
        name: "Chapéu de chuva",
        price: 100,
        picture: require("../../assets/art/outfits/rain-hat.webp"),
        aspectRatio: 1052 / 658,
        anchor: { x: 0.5, y: 0.75 },
        widthRatio: 1.22,
        rise: -0.008,
    },
    {
        id: "party-hat",
        slot: "hat",
        name: "Chapéu de festa",
        price: 110,
        picture: require("../../assets/art/outfits/party-hat.webp"),
        aspectRatio: 1052 / 1306,
        anchor: { x: 0.5, y: 0.9 },
        widthRatio: 0.6,
        rise: -0.1,
    },
    {
        id: "straw-hat",
        slot: "hat",
        name: "Chapéu de palha",
        price: 120,
        picture: require("../../assets/art/outfits/straw-hat.webp"),
        aspectRatio: 1052 / 628,
        anchor: { x: 0.5, y: 0.715 },
        widthRatio: 1.3,
        rise: -0.024,
    },
    {
        id: "santa-hat",
        slot: "hat",
        name: "Gorro de Natal",
        price: 140,
        picture: require("../../assets/art/outfits/santa-hat.webp"),
        aspectRatio: 1052 / 737,
        anchor: { x: 0.407, y: 0.8 },
        widthRatio: 1.28,
        rise: 0,
    },
    {
        id: "sailor-hat",
        slot: "hat",
        name: "Chapéu de marinheiro",
        price: 160,
        picture: require("../../assets/art/outfits/sailor-hat.webp"),
        aspectRatio: 1052 / 678,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 0.95,
        rise: -0.04,
    },
    {
        id: "flower-crown",
        slot: "hat",
        name: "Coroa de flores",
        price: 180,
        picture: require("../../assets/art/outfits/flower-crown.webp"),
        aspectRatio: 1050 / 548,
        anchor: { x: 0.5, y: 0.53 },
        widthRatio: 0.98,
        rise: -0.1,
    },
    {
        id: "chef-hat",
        slot: "hat",
        name: "Chapéu de cozinheiro",
        price: 200,
        picture: require("../../assets/art/outfits/chef-hat.webp"),
        aspectRatio: 1054 / 805,
        anchor: { x: 0.5, y: 0.86 },
        widthRatio: 1.12,
        rise: -0.02,
    },
    {
        id: "cowboy-hat",
        slot: "hat",
        name: "Chapéu de vaqueiro",
        price: 240,
        picture: require("../../assets/art/outfits/cowboy-hat.webp"),
        aspectRatio: 1052 / 682,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 1.32,
        rise: -0.02,
    },
    {
        id: "detective-hat",
        slot: "hat",
        name: "Chapéu de detetive",
        price: 300,
        picture: require("../../assets/art/outfits/detective-hat.webp"),
        aspectRatio: 1052 / 821,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 1.02,
        rise: 0.008,
    },
    {
        id: "graduation-cap",
        slot: "hat",
        name: "Chapéu de formatura",
        price: 400,
        picture: require("../../assets/art/outfits/graduation-cap.webp"),
        aspectRatio: 1052 / 755,
        anchor: { x: 0.497, y: 0.62 },
        widthRatio: 1.3,
        rise: -0.02,
    },
    {
        id: "top-hat",
        slot: "hat",
        name: "Cartola",
        price: 500,
        picture: require("../../assets/art/outfits/top-hat.webp"),
        aspectRatio: 1052 / 797,
        anchor: { x: 0.5, y: 0.8 },
        widthRatio: 1.02,
        rise: -0.06,
    },
    {
        id: "crown",
        slot: "hat",
        name: "Coroa de ouro",
        price: 800,
        picture: require("../../assets/art/outfits/crown.webp"),
        aspectRatio: 1052 / 740,
        anchor: { x: 0.5, y: 0.84 },
        widthRatio: 0.82,
        rise: -0.06,
    },
    {
        id: "reading-glasses",
        slot: "glasses",
        name: "Óculos de leitura",
        price: 150,
        picture: require("../../assets/art/outfits/reading-glasses.webp"),
        aspectRatio: 1052 / 524,
        anchor: { x: 0.5, y: 0.47 },
        widthRatio: 2.206,
        rise: 0,
    },
    {
        id: "square-glasses",
        slot: "glasses",
        name: "Óculos de tartaruga",
        price: 170,
        picture: require("../../assets/art/outfits/square-glasses.webp"),
        aspectRatio: 1052 / 519,
        anchor: { x: 0.5, y: 0.486 },
        widthRatio: 2.289,
        rise: 0,
    },
    {
        id: "heart-glasses",
        slot: "glasses",
        name: "Óculos de coração",
        price: 200,
        picture: require("../../assets/art/outfits/heart-glasses.webp"),
        aspectRatio: 1052 / 532,
        anchor: { x: 0.5, y: 0.48 },
        widthRatio: 2.239,
        rise: 0,
    },
    {
        id: "sunglasses",
        slot: "glasses",
        name: "Óculos de sol",
        price: 250,
        picture: require("../../assets/art/outfits/sunglasses.webp"),
        aspectRatio: 1052 / 501,
        anchor: { x: 0.5, y: 0.47 },
        widthRatio: 2.294,
        rise: 0,
    },
    {
        id: "star-glasses",
        slot: "glasses",
        name: "Óculos de estrela",
        price: 280,
        picture: require("../../assets/art/outfits/star-glasses.webp"),
        aspectRatio: 1052 / 578,
        anchor: { x: 0.5, y: 0.53 },
        widthRatio: 2.351,
        rise: 0,
    },
    {
        id: "aviator-goggles",
        slot: "glasses",
        name: "Óculos de aviador",
        price: 350,
        picture: require("../../assets/art/outfits/aviator-goggles.webp"),
        aspectRatio: 1052 / 572,
        anchor: { x: 0.5, y: 0.52 },
        widthRatio: 2.586,
        rise: 0,
    },
    {
        id: "orange-scarf",
        slot: "neck",
        name: "Cachecol laranja",
        price: 0,
        picture: require("../../assets/art/outfits/orange-scarf.webp"),
        aspectRatio: 1050 / 646,
        anchor: { x: 0.5, y: 0.32 },
        widthRatio: 1.58,
        rise: 0,
    },
    {
        id: "bow-tie",
        slot: "neck",
        name: "Gravata-borboleta",
        price: 70,
        picture: require("../../assets/art/outfits/bow-tie.webp"),
        aspectRatio: 1052 / 545,
        anchor: { x: 0.5, y: 0.35 },
        widthRatio: 1.46,
        rise: 0,
    },
    {
        id: "bandana",
        slot: "neck",
        name: "Lenço azul",
        price: 90,
        picture: require("../../assets/art/outfits/bandana.webp"),
        aspectRatio: 1052 / 730,
        anchor: { x: 0.5, y: 0.37 },
        widthRatio: 1.46,
        rise: 0,
    },
    {
        id: "striped-scarf",
        slot: "neck",
        name: "Cachecol listrado",
        price: 130,
        picture: require("../../assets/art/outfits/striped-scarf.webp"),
        aspectRatio: 1050 / 615,
        anchor: { x: 0.5, y: 0.29 },
        widthRatio: 1.56,
        rise: 0,
    },
    {
        id: "necktie",
        slot: "neck",
        name: "Gravata",
        price: 140,
        picture: require("../../assets/art/outfits/necktie.webp"),
        aspectRatio: 1052 / 885,
        anchor: { x: 0.5, y: 0.35 },
        widthRatio: 1.4,
        rise: 0,
    },
    {
        id: "flower-garland",
        slot: "neck",
        name: "Colar de flores",
        price: 160,
        picture: require("../../assets/art/outfits/flower-garland.webp"),
        aspectRatio: 1050 / 664,
        anchor: { x: 0.5, y: 0.42 },
        widthRatio: 1.36,
        rise: 0,
    },
    {
        id: "pearl-necklace",
        slot: "neck",
        name: "Colar de pérolas",
        price: 220,
        picture: require("../../assets/art/outfits/pearl-necklace.webp"),
        aspectRatio: 1050 / 720,
        anchor: { x: 0.5, y: 0.43 },
        widthRatio: 1.34,
        rise: 0,
    },
    {
        id: "gold-medal",
        slot: "neck",
        name: "Medalha de ouro",
        price: 350,
        picture: require("../../assets/art/outfits/gold-medal.webp"),
        aspectRatio: 1052 / 999,
        anchor: { x: 0.5, y: 0.36 },
        widthRatio: 1.16,
        rise: 0,
    },
    {
        id: "hero-cape",
        slot: "neck",
        name: "Capa de herói",
        price: 450,
        picture: require("../../assets/art/outfits/hero-cape.webp"),
        aspectRatio: 1052 / 570,
        anchor: { x: 0.5, y: 0.42 },
        widthRatio: 1.38,
        rise: 0,
        behindBody: {
            picture: require("../../assets/art/outfits/hero-cape-fabric.webp"),
            aspectRatio: 1052 / 926,
            anchor: { x: 0.5, y: 0.09 },
            widthRatio: 2.85,
            rise: -0.15,
        },
        shelfPicture: {
            picture: require("../../assets/art/outfits/hero-cape-whole.webp"),
            aspectRatio: 440 / 396,
        },
    },
] as const satisfies readonly IOutfitItem[];

export type TOutfitItemId = (typeof OUTFIT_ITEMS)[number]["id"];

export type TWornOutfit = Partial<Record<TOutfitSlot, TOutfitItemId>>;

/** What the elephant wears until the player changes it. */
export const STARTING_OUTFIT: TWornOutfit = { neck: "orange-scarf" };

export const getOutfitItem = (itemId: TOutfitItemId): IOutfitItem & { id: TOutfitItemId } =>
    OUTFIT_ITEMS.find(({ id }) => id === itemId) ?? OUTFIT_ITEMS[0];

/**
 * Pictures drawn on the elephant for the accessories it wears.
 */
export const listOutfitPictures = (outfit: TWornOutfit): number[] =>
    Object.values(outfit).flatMap((itemId) => {
        const { picture, behindBody } = getOutfitItem(itemId);
        return behindBody ? [picture, behindBody.picture] : [picture];
    });
