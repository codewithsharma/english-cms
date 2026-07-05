import { course1RemainingTopics } from "./content/course1-remaining";
import { course1Topic11Patches } from "./content/course1-topic11-patches";
import {
  auditTrueFalsePrompts,
  loadCourseTopics,
  verifyCourseCounts,
} from "./loadCourseContent";

async function main(): Promise<void> {
  await loadCourseTopics(course1Topic11Patches);
  await loadCourseTopics(course1RemainingTopics);

  const counts = await verifyCourseCounts("job-interview-career-growth");
  const audit = await auditTrueFalsePrompts();

  console.log(`Course 1: ${counts.topics} topics, ${counts.lessons} lessons`);
  console.log(`TrueFalse prompt audit (all loaded lessons): ${audit.ok ? "PASS" : "FAIL"}`);
  if (!audit.ok) {
    console.log(JSON.stringify(audit.missing, null, 2));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
