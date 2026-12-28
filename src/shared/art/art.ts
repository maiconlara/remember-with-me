/**
 * Painted art made for the app (backgrounds, logo, mascot, rewards, icons and game covers), by name.
 */
export const ART = {
    homeBackground: require("../../assets/art/home-background.webp"),
    pageBackground: require("../../assets/art/page-background.webp"),
    scenePark: require("../../assets/art/scene-park.webp"),
    sceneNames: require("../../assets/art/scene-names.webp"),
    sceneShopping: require("../../assets/art/scene-shopping.webp"),
    scenePhone: require("../../assets/art/scene-phone.webp"),
    scenePairs: require("../../assets/art/scene-pairs.webp"),
    logo: require("../../assets/art/logo.webp"),
    mascotCheering: require("../../assets/art/mascot-cheering.webp"),
    mascotEncouraging: require("../../assets/art/mascot-encouraging.webp"),
    mascotTrophy: require("../../assets/art/mascot-trophy.webp"),
    mascotThinking: require("../../assets/art/mascot-thinking.webp"),
    mascotWaving: require("../../assets/art/mascot-waving.webp"),
    mascotPointingUp: require("../../assets/art/mascot-pointing-up.webp"),
    mascotWalking: require("../../assets/art/mascot-walking.webp"),
    mascotPortrait: require("../../assets/art/mascot-portrait.webp"),
    peanut: require("../../assets/art/peanut.webp"),
    experienceStar: require("../../assets/art/experience-star.webp"),
    star: require("../../assets/art/star.webp"),
    emptyStar: require("../../assets/art/empty-star.webp"),
    chest: require("../../assets/art/chest.webp"),
    openChest: require("../../assets/art/open-chest.webp"),
    padlock: require("../../assets/art/padlock.webp"),
    sun: require("../../assets/art/sun.webp"),
    woodGrain: require("../../assets/art/wood-grain.webp"),
    homeIcon: require("../../assets/art/home-icon.webp"),
    gamesIcon: require("../../assets/art/games-icon.webp"),
    progressIcon: require("../../assets/art/progress-icon.webp"),
    shopIcon: require("../../assets/art/shop-icon.webp"),
    shopAwning: require("../../assets/art/shop-awning.webp"),
    settingsIcon: require("../../assets/art/settings-icon.webp"),
    musicIcon: require("../../assets/art/music-icon.webp"),
    soundsIcon: require("../../assets/art/sounds-icon.webp"),
    bellIcon: require("../../assets/art/bell-icon.webp"),
    cloudIcon: require("../../assets/art/cloud-icon.webp"),
    coverNames: require("../../assets/art/cover-names.webp"),
    coverShopping: require("../../assets/art/cover-shopping.webp"),
    coverPhone: require("../../assets/art/cover-phone.webp"),
    coverPairs: require("../../assets/art/cover-pairs.webp"),
} satisfies Record<string, number>;

export type TArtName = keyof typeof ART;

export const LOGO_ASPECT_RATIO = 900 / 547;
