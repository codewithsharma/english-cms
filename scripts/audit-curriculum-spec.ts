import { readFileSync } from "fs";

/** Locked curriculum spec from handoff doc (line 114). */
const SPEC = [
  {
    course: "The Job Interview & Career Growth",
    slug: "job-interview-career-growth",
    unlockLevel: 1,
    order: 1,
    topics: [
      { num: "1.1", title: "Introducing Yourself & Background", levelTier: "1-2", order: 1 },
      { num: "1.2", title: "Talking About Experience & Skills", levelTier: "3-4", order: 2 },
      { num: "1.3", title: "Handling Tough Questions", levelTier: "5-7", order: 3 },
      { num: "1.4", title: "Asking the Interviewer Questions", levelTier: "8-10", order: 4 },
    ],
  },
  {
    course: "Everyday Essentials & Small Talk",
    slug: "everyday-essentials-small-talk",
    unlockLevel: 1,
    order: 2,
    topics: [
      { num: "2.1", title: "Greetings & Pleasantries", levelTier: "1-2", order: 1 },
      { num: "2.2", title: "Family, Hobbies & Weekend Plans", levelTier: "3-4", order: 2 },
      { num: "2.3", title: "Making Plans & Invitations", levelTier: "5-7", order: 3 },
      { num: "2.4", title: "Talking About News & Media", levelTier: "8-10", order: 4 },
    ],
  },
  {
    course: "The Professional Workplace",
    slug: "professional-workplace",
    unlockLevel: 1,
    order: 3,
    topics: [
      { num: "3.1", title: "Office Routines & Setup", levelTier: "1-2", order: 1 },
      { num: "3.2", title: "Meetings & Updates", levelTier: "3-4", order: 2 },
      { num: "3.3", title: "Phone Calls & Client Chats", levelTier: "5-7", order: 3 },
      { num: "3.4", title: "Email & Formal Register", levelTier: "8-10", order: 4 },
    ],
  },
  {
    course: "Travel, Transport & Hospitality",
    slug: "travel-transport-hospitality",
    unlockLevel: 1,
    order: 4,
    topics: [
      { num: "4.1", title: "Airports & Railway Stations", levelTier: "1-2", order: 1 },
      { num: "4.2", title: "Hotels & Check-in", levelTier: "3-4", order: 2 },
      { num: "4.3", title: "Restaurants & Ordering Food", levelTier: "5-7", order: 3 },
      { num: "4.4", title: "Tourist Attractions & Getting Lost", levelTier: "8-10", order: 4 },
    ],
  },
  {
    course: "Expressing Ideas & Opinions",
    slug: "expressing-ideas-opinions",
    unlockLevel: 5,
    order: 5,
    topics: [
      { num: "5.1", title: "Likes, Dislikes & Preferences", levelTier: "5-7", order: 1 },
      { num: "5.2", title: "Giving Advice & Suggestions", levelTier: "5-7", order: 2 },
      { num: "5.3", title: "Explaining Problems & Solutions", levelTier: "8-10", order: 3 },
      { num: "5.4", title: "Storytelling & Anecdotes", levelTier: "8-10", order: 4 },
    ],
  },
] as const;

async function main(): Promise<void> {
  const token = readFileSync(".content-loader-token", "utf8").trim();
  const base = "http://localhost:1337";
  const h = { Authorization: `Bearer ${token}` };

  const courses = await fetch(
    `${base}/api/courses?pagination[pageSize]=10&populate[topics][sort][0]=order:asc`,
    { headers: h }
  ).then((r) => r.json());

  type TopicRow = {
    slug: string;
    title: string;
    levelTier: string;
    order: number;
  };

  type CourseRow = {
    slug: string;
    title: string;
    order: number;
    unlockLevel: number;
    topics?: TopicRow[];
  };

  const deviations: string[] = [];
  const matches: string[] = [];

  for (const specCourse of SPEC) {
    const actual = (courses.data as CourseRow[]).find((c) => c.slug === specCourse.slug);
    if (!actual) {
      deviations.push(`MISSING COURSE: ${specCourse.course} (${specCourse.slug})`);
      continue;
    }

    if (actual.title !== specCourse.course) {
      deviations.push(
        `Course ${specCourse.order} title: spec "${specCourse.course}" vs Strapi "${actual.title}"`
      );
    }
    if (actual.order !== specCourse.order) {
      deviations.push(
        `Course ${specCourse.order} order: spec ${specCourse.order} vs Strapi ${actual.order}`
      );
    }
    if (actual.unlockLevel !== specCourse.unlockLevel) {
      deviations.push(
        `Course ${specCourse.order} unlockLevel: spec ${specCourse.unlockLevel} vs Strapi ${actual.unlockLevel}`
      );
    }

    const topics = actual.topics ?? [];
    for (const specTopic of specCourse.topics) {
      const byOrder = topics.find((t) => t.order === specTopic.order);
      const byTitle = topics.find((t) => t.title === specTopic.title);

      if (!byOrder) {
        deviations.push(`${specTopic.num} MISSING at order ${specTopic.order}`);
        continue;
      }

      const titleOk = byOrder.title === specTopic.title;
      const tierOk = byOrder.levelTier === specTopic.levelTier;
      const orderOk = byOrder.order === specTopic.order;

      if (titleOk && tierOk && orderOk) {
        matches.push(`${specTopic.num} ✓ ${specTopic.title} (${specTopic.levelTier})`);
      } else {
        const parts = [`${specTopic.num} DEVIATION at order ${specTopic.order}:`];
        if (!titleOk) {
          parts.push(`  title: spec "${specTopic.title}" vs Strapi "${byOrder.title}" (slug: ${byOrder.slug})`);
        }
        if (!tierOk) {
          parts.push(`  levelTier: spec "${specTopic.levelTier}" vs Strapi "${byOrder.levelTier}"`);
        }
        if (!orderOk) {
          parts.push(`  order: spec ${specTopic.order} vs Strapi ${byOrder.order}`);
        }
        if (byTitle && byTitle.order !== specTopic.order) {
          parts.push(`  (correct title exists at wrong order ${byTitle.order}, slug: ${byTitle.slug})`);
        }
        deviations.push(parts.join("\n"));
      }
    }
  }

  console.log("=== CURRICULUM AUDIT: Strapi vs locked spec ===\n");
  console.log(`Matches: ${matches.length}/20`);
  matches.forEach((m) => console.log(m));
  console.log(`\nDeviations: ${deviations.length}`);
  if (deviations.length) {
    console.log("\n--- DEVIATIONS ---");
    deviations.forEach((d) => console.log(d + "\n"));
    process.exit(1);
  }
  console.log("\nAll 20 topics match spec.");
}

main().catch(console.error);
