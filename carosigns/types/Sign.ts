import type { ReactNode } from "react";
import type { ImageURISource } from "react-native";

export type SignImageSource = number | ImageURISource;

export type LevelType = "stream" | "normal" | "working";

export type WorkingLevelKey = "rookie" | "elite" | "expert";

export type WorkingLevelDetail = {
  procedure?: string | (() => ReactNode);
  procedureImages?: SignImageSource[];
  layout?: string;
  layoutImages?: SignImageSource[];
  passRequirements?: string[];
};

export type Deductions = {
  minor?: string[];
  substantial?: string[];
  nq?: string[];
};

export type Sign = {
  signType?: LevelType;
  category?: string[];
  name: string;
  icon?: SignImageSource;
  title: string;
  levels?: Record<WorkingLevelKey, WorkingLevelDetail>;
  excludeFromPractice?: boolean;
  hideNameOnGrid?: boolean;
  description?: string | (() => ReactNode);
  tips?: string;
  deductions?: Deductions;
  reward?: boolean;
  practiceNextRestriction?: string[];
  practiceOnlyAfter?: string[];
  changeSide?: boolean;
  limitedCues?: boolean;
};

export type Level = {
  name: string;
  type: LevelType;
  buttonColor?: string;
  icon?: string;
  isfavourites?: boolean;
  signs: Sign[];
};

export type PracticeModePhase = "setup" | "running" | "viewSign";

export type PracticeModeState = {
  active: boolean;
  state?: PracticeModePhase;
};
