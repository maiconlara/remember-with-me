import { getStarsFromMistakes } from "../shared/level-progress";

interface IShoppingRoundTally {
    listSize: number;
    foundCount: number;
    wrongCount: number;
}

/**
 * Stars of a shopping round. Every item left behind and every item tapped
 * that was not on the list counts as one slip: three stars with none, two
 * with a single slip and one for finishing. Three stars match the round the
 * game counts as right.
 */
export const getShoppingRoundStars = ({ listSize, foundCount, wrongCount }: IShoppingRoundTally): number =>
    getStarsFromMistakes(listSize - foundCount + wrongCount);
