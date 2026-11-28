import _ from "lodash";
import SignsDB from "../data/SignDb";
import { Sign } from "../types/Sign";

const getRandomElement = <T>(list: T[]): T | undefined => {
  if (list.length === 0) return undefined;
  return list[Math.floor(Math.random() * list.length)];
};

export const selectNextPracticeSign = (
  signs: Sign[],
  currentSign: Sign | undefined,
  allSigns: Sign[] = SignsDB.Signs
): Sign | undefined => {
  if (signs.length === 0) {
    return undefined;
  }

  if (
    currentSign?.practiceNextRestriction &&
    !_.isEmpty(currentSign.practiceNextRestriction)
  ) {
    const candidates = currentSign.practiceNextRestriction;
    const signID = getRandomElement(candidates);
    const restrictedSign =
      signs.find((x) => x.name === signID) ??
      allSigns.find((x) => x.name === signID);
    if (restrictedSign) {
      return restrictedSign;
    }
  }

  const eligibleSigns = signs.filter((candidateSign) => {
    if (candidateSign.excludeFromPractice) {
      return false;
    }
    if (_.isEmpty(candidateSign.practiceOnlyAfter)) {
      return true;
    }
    return (
      currentSign !== undefined &&
      Boolean(candidateSign.practiceOnlyAfter?.includes(currentSign.name))
    );
  });

  if (eligibleSigns.length > 0) {
    return getRandomElement(eligibleSigns);
  }

  const nonExcludedSigns = signs.filter((s) => !s.excludeFromPractice);
  if (nonExcludedSigns.length > 0) {
    return getRandomElement(nonExcludedSigns);
  }

  return undefined;
};
