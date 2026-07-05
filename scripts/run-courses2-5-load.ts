import { course2 } from "./content/course2";
import { course3 } from "./content/course3";
import { course4 } from "./content/course4";
import { course5 } from "./content/course5";
import {
  auditTrueFalsePrompts,
  loadFullCourse,
  verifyCourseCounts,
} from "./loadCourseContent";

const courses = [course2, course3, course4, course5];

async function main(): Promise<void> {
  for (const course of courses) {
    await loadFullCourse(course);
    const counts = await verifyCourseCounts(course.course.slug);
    console.log(`${course.course.slug}: ${counts.topics} topics, ${counts.lessons} lessons`);
  }

  const audit = await auditTrueFalsePrompts();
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
