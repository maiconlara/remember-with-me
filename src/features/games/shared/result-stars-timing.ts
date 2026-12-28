const FIRST_STAR_LANDING_MS = 420;
const STAR_STAGGER_MS = 360;
const PAUSE_AFTER_STARS_MS = 180;

/** How long a star takes to fall into its place. */
export const STAR_FALL_MS = 300;

/**
 * When each star of a result touches its place, counted from the moment the
 * screen opens.
 *
 * @param starIndex - Position of the star, starting at 0.
 */
export const getStarLandingMs = (starIndex: number): number => FIRST_STAR_LANDING_MS + starIndex * STAR_STAGGER_MS;

/**
 * How long the reward waits until every star of the round has landed.
 */
export const getStarsShowMs = (stars: number): number => getStarLandingMs(stars - 1) + PAUSE_AFTER_STARS_MS;
