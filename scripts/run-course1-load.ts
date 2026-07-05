import { course1RemainingTopics } from "./content/course1-remaining";
import { loadCourseTopics, verifyCourseCounts } from "./loadCourseContent";

async function main(): Promise<void> {
  await loadCourseTopics(course1RemainingTopics);
  const counts = await verifyCourseCounts(course1RemainingTopics.courseSlug);
  console.log(`Verification: ${counts.topics} topics, ${counts.lessons} lessons in Strapi`);
}

main().catch((err) => {
  console.error("Load failed:", err);
  process.exit(1);
});
