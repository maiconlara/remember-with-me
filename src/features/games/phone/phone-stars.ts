import { getStarsFromMistakes } from "../shared/level-progress";

/**
 * Stars of a phone round: three with every digit in its place, two with a
 * single digit wrong and one for finishing. Three stars match the round the
 * game counts as right.
 *
 * @param digitCount - Digits of the number.
 * @param digitsInPlace - Digits typed in the right position.
 */
export const getPhoneRoundStars = (digitCount: number, digitsInPlace: number): number =>
    getStarsFromMistakes(digitCount - digitsInPlace);
