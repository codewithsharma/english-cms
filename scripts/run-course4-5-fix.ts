import { course4, course4RetiredTopicSlugs } from "./content/course4";
import { course5 } from "./content/course5";
import {
  auditTrueFalsePrompts,
  deleteTopicsBySlugs,
  loadFullCourse,
  verifyCourseCounts,
} from "./loadCourseContent";

/** Slugs from incorrect Course 5 generation drift. */
const course5RetiredTopicSlugs = [
  "agreeing-disagreeing-politely",
  "giving-reasons-examples",
  "persuasion-recommendations",
  "debating-complex-arguments",
];

async function main(): Promise<void> {
  await loadFullCourse(course4);
  await loadFullCourse(course5);

  await deleteTopicsBySlugs([...course4RetiredTopicSlugs, ...course5RetiredTopicSlugs]);

  for (const slug of ["travel-transport-hospitality", "expressing-ideas-opinions"]) {
    const counts = await verifyCourseCounts(slug);
    console.log(`${slug}: ${counts.topics} topics, ${counts.lessons} lessons`);
  }

  const prompts = await auditTrueFalsePrompts();
  console.log(`TrueFalse prompt audit: ${prompts.ok ? "PASS" : "FAIL"}`);
  if (!prompts.ok) {
    console.log(JSON.stringify(prompts.missing, null, 2));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
