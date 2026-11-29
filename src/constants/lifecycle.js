/**
 * Agricultural Lifecycle & Activity Constants
 */

export const LIFECYCLE_STAGES = [
  "seed_sowing",
  "germination",
  "seedling",
  "vegetative",
  "flowering",
  "fruiting",
  "maturity",
  "harvest",
];

export const STAGE_DISPLAY_NAMES = {
  seed_sowing: "Seed Sowing",
  germination: "Germination",
  seedling: "Seedling",
  vegetative: "Vegetative",
  flowering: "Flowering",
  fruiting: "Fruiting",
  maturity: "Maturity",
  harvest: "Harvest",
};

export const ACTIVITY_TYPES = [
  "measurement",
  "photo",
  "irrigation",
  "treatment",
  "disease_pest",
  "harvest",
];

export const CROP_STATUSES = [
  "active",
  "harvested",
  "archived",
];

export default {
  LIFECYCLE_STAGES,
  STAGE_DISPLAY_NAMES,
  ACTIVITY_TYPES,
  CROP_STATUSES,
};
