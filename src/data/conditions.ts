export type QualifyingConditionIcon =
  | "activity"
  | "heartPulse"
  | "eye"
  | "brain"
  | "zap"
  | "bone"
  | "waves"
  | "moon"
  | "cloud"
  | "flame"
  | "scale"
  | "apple";

/** Homepage qualifying conditions grid (3×4, column order), per design. */
export const qualifyingConditionsGrid: { name: string; icon: QualifyingConditionIcon }[] = [
  { name: "Cancer", icon: "heartPulse" },
  { name: "PTSD", icon: "brain" },
  { name: "Migraines", icon: "waves" },
  { name: "Insomnia", icon: "moon" },
  { name: "Glaucoma", icon: "eye" },
  { name: "Chronic Pain", icon: "activity" },
  { name: "Anxiety", icon: "cloud" },
  { name: "Crohn's", icon: "flame" },
  { name: "Epilepsy", icon: "zap" },
  { name: "Arthritis", icon: "bone" },
  { name: "Cachexia", icon: "scale" },
  { name: "Anorexia", icon: "apple" },
];

/** Legacy icon list — used if other pages need the full set later. */
export type Condition = {
  name: string;
  icon:
    | "activity"
    | "heartPulse"
    | "eye"
    | "brain"
    | "zap"
    | "bone"
    | "head"
    | "waves"
    | "droplets"
    | "weight"
    | "shield"
    | "plus";
};

export const conditions: Condition[] = [
  { name: "Chronic Pain", icon: "activity" },
  { name: "Cancer", icon: "heartPulse" },
  { name: "Glaucoma", icon: "eye" },
  { name: "Epilepsy", icon: "zap" },
  { name: "Seizure Disorders", icon: "brain" },
  { name: "Arthritis", icon: "bone" },
  { name: "Migraines", icon: "head" },
  { name: "Persistent Muscle Spasms", icon: "waves" },
  { name: "Severe Nausea", icon: "droplets" },
  { name: "Cachexia", icon: "weight" },
  { name: "HIV/AIDS", icon: "shield" },
  { name: "Other Chronic or Debilitating Conditions", icon: "plus" },
];