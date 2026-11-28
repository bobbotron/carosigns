import { selectNextPracticeSign } from "../../utils/practiceSignSelector";
import { Sign } from "../../types/Sign";

describe("selectNextPracticeSign", () => {
  const sign120: Sign = {
    name: "120",
    title: "120. Normal Pace",
    category: ["Novice"],
  };
  const sign200: Sign = {
    name: "200",
    title: "200. HALT - Fast From Sit",
    category: ["Advanced"],
    practiceNextRestriction: ["120"],
  };
  const sign214: Sign = {
    name: "214",
    title: "214. HALT - Leave Dog",
    category: ["Advanced"],
    practiceNextRestriction: ["216"],
  };
  const sign216: Sign = {
    name: "216",
    title: "216. Finish Right",
    category: ["Advanced"],
    practiceOnlyAfter: ["214", "215"],
  };
  const excludedSign: Sign = {
    name: "Start",
    title: "Start",
    excludeFromPractice: true,
  };

  it("returns undefined for an empty sign pool", () => {
    expect(selectNextPracticeSign([], undefined, [])).toBeUndefined();
  });

  it("resolves cross-level practiceNextRestriction from allSigns when not in filtered signs pool", () => {
    // Only Advanced signs in pool (sign 200), but restriction points to Novice sign 120
    const pool = [sign200];
    const allSigns = [sign120, sign200];

    const next = selectNextPracticeSign(pool, sign200, allSigns);
    expect(next).toEqual(sign120);
  });

  it("falls back to eligible signs in pool if practiceNextRestriction sign does not exist anywhere", () => {
    const signWithMissingRestriction: Sign = {
      name: "999",
      title: "999. Custom",
      practiceNextRestriction: ["NON_EXISTENT"],
    };
    const pool = [sign120];

    const next = selectNextPracticeSign(
      pool,
      signWithMissingRestriction,
      pool
    );
    expect(next).toEqual(sign120);
  });

  it("does not pick excludeFromPractice signs or practiceOnlyAfter signs when starting", () => {
    const pool = [excludedSign, sign216, sign120];

    for (let i = 0; i < 10; i++) {
      const next = selectNextPracticeSign(pool, undefined, pool);
      expect(next).toEqual(sign120);
    }
  });

  it("returns undefined if pool only contains excludeFromPractice signs", () => {
    const pool = [excludedSign];
    expect(selectNextPracticeSign(pool, undefined, pool)).toBeUndefined();
  });

  it("allows practiceOnlyAfter signs when currentSign matches requirement", () => {
    const pool = [sign216];
    const next = selectNextPracticeSign(pool, sign214, [sign214, sign216]);
    expect(next).toEqual(sign216);
  });
});
