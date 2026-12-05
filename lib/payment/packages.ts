export interface PackageTier {
  id: string;
  label: string;
  priceLkr: number;
}

export interface Package {
  id: string;
  name: string;
  date: string;
  remark: string;
  tiers: PackageTier[];
}

export const PACKAGES: Package[] = [
  {
    id: "swimming-gala",
    name: "Swimming Gala Registration",
    date: "2027 March (TBC)",
    remark: "Special free registration for Deraniyagala villagers.",
    tiers: [
      { id: "villager", label: "Deraniyagala Villager", priceLkr: 0 },
      { id: "outside", label: "Outside Deraniyagala", priceLkr: 1000 },
    ],
  },
  {
    id: "workshop-1",
    name: "Pre-Congress Workshop 1 – Relationship",
    date: "2027 March (TBC)",
    remark: "Open to participants aged 18 years and above.",
    tiers: [
      { id: "general", label: "General Participant", priceLkr: 7500 },
      { id: "student", label: "University Student", priceLkr: 3000 },
    ],
  },
  {
    id: "workshop-2",
    name: "Pre-Congress Workshop 2",
    date: "2027 March (TBC)",
    remark: "University student concession applies.",
    tiers: [
      { id: "general", label: "General Participant", priceLkr: 7500 },
      { id: "student", label: "University Student", priceLkr: 3000 },
    ],
  },
  {
    id: "wetland-tour",
    name: "Wetland Guided Tour",
    date: "2027 March 20 (AM)",
    remark: "Morning guided tour.",
    tiers: [
      { id: "all", label: "All Participants", priceLkr: 2000 },
    ],
  },
  {
    id: "inauguration",
    name: "Inauguration Ceremony",
    date: "2027 March 20 (PM)",
    remark: "Children's registration rate applies.",
    tiers: [
      { id: "adult", label: "Adult", priceLkr: 6000 },
      { id: "child", label: "Child", priceLkr: 3000 },
    ],
  },
  {
    id: "field-visit",
    name: "Field Visit",
    date: "2027 March 21",
    remark: "Reduced rate for children below 12 years.",
    tiers: [
      { id: "adult", label: "Adult", priceLkr: 7500 },
      { id: "child", label: "Child (below 12)", priceLkr: 3000 },
    ],
  },
  {
    id: "blue-mind",
    name: "Blue Mind Congress",
    date: "2027 March 22",
    remark: "Student concession applies.",
    tiers: [
      { id: "general", label: "General Participant", priceLkr: 7500 },
      { id: "student", label: "Student", priceLkr: 3000 },
    ],
  },
];
