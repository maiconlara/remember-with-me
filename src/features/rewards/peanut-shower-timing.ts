export const FLYING_PEANUT_COUNT = 8;

const FIRST_LANDING_MS = 750;
const LANDING_GAP_MS = 95;

/**
 * When a peanut of the shower reaches the counter, counting from the burst.
 * The bloops of `peanut-shower.wav` play at these same moments, so changing
 * one means changing the other.
 *
 * @param order - Position of the peanut in the shower, starting at 0.
 */
export const getPeanutLandingMs = (order: number): number => FIRST_LANDING_MS + order * LANDING_GAP_MS;
