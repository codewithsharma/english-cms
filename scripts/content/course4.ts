import { course4Topics12 } from "./course4-topics12";
import { course4Topics34 } from "./course4-topics34";
import type { FullCourseLoad } from "./types";

export const course4: FullCourseLoad = {
  course: {
    slug: "travel-transport-hospitality",
    title: "Travel, Transport & Hospitality",
    description: "Navigate airports, railway stations, hotels, restaurants, and tourist sites in English.",
    order: 4,
    unlockLevel: 1,
  },
  topics: [...course4Topics12, ...course4Topics34],
};

/** Slugs from the incorrect generation drift — delete from Strapi after reload. */
export const course4RetiredTopicSlugs = [
  "at-the-airport",
  "hotels-accommodation",
  "getting-around-directions",
  "emergencies-travel-problems",
] as const;
