/**
 * Painted art made for the app (backgrounds, logo, mascot, rewards, icons of the home and game covers), by name.
 */
export const ART = {
    homeBackground: require("../../assets/art/home-background.webp"),
    shareCardBackground: require("../../assets/art/home-background-old.webp"),
    pageBackground: require("../../assets/art/page-background.webp"),
    logo: require("../../assets/art/logo.webp"),
    mascotCheering: require("../../assets/art/mascot-cheering.webp"),
    mascotEncouraging: require("../../assets/art/mascot-encouraging.webp"),
    mascotTrophy: require("../../assets/art/mascot-trophy.webp"),
    mascotPortrait: require("../../assets/art/mascot-portrait.webp"),
    peanut: require("../../assets/art/peanut.webp"),
    shopIcon: require("../../assets/art/shop-icon.webp"),
    settingsIcon: require("../../assets/art/settings-icon.webp"),
    exitIcon: require("../../assets/art/exit-icon.webp"),
    experienceStar: require("../../assets/art/experience-star.webp"),
    coverNames: require("../../assets/art/cover-names.webp"),
    coverShopping: require("../../assets/art/cover-shopping.webp"),
    coverPhone: require("../../assets/art/cover-phone.webp"),
    coverPairs: require("../../assets/art/cover-pairs.webp"),
} satisfies Record<string, number>;

export type TArtName = keyof typeof ART;

export const LOGO_ASPECT_RATIO = 900 / 547;
