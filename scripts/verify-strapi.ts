import { readFileSync } from "fs";
import { auditTrueFalsePrompts } from "./loadCourseContent";

async function main(): Promise<void> {
  const token = readFileSync(".content-loader-token", "utf8").trim();
  const base = "http://localhost:1337";
  const h = { Authorization: `Bearer ${token}` };

  const courses = await fetch(`${base}/api/courses?pagination[pageSize]=10`, { headers: h }).then(
    (r) => r.json()
  );
  console.log("Courses:", courses.data.length);
  courses.data.forEach((c: { order: number; slug: string }) =>
    console.log(" -", c.order, c.slug)
  );

  const lessons = await fetch(`${base}/api/lessons?pagination[pageSize]=1`, { headers: h }).then(
    (r) => r.json()
  );
  console.log("Total lessons:", lessons.meta.pagination.total);

  const l54 = await fetch(
    `${base}/api/lessons?filters[lessonNumber][$eq]=5&filters[topic][slug][$eq]=asking-the-interviewer-questions&populate=topic`,
    { headers: h }
  ).then((r) => r.json());

  const l = l54.data[0];
  console.log("\nTopic 1.4 Lesson 5 (Strapi):");
  console.log("targetReferenceText:", l.targetReferenceText);
  console.log("speakingPrompt:", l.speakingPrompt);
  console.log("passThresholdUI:", l.passThresholdUI);
  console.log("exampleSentences:", JSON.stringify(l.exampleSentences));
  const tf = l.quizConfig.find((q: { gameType: string }) => q.gameType === "TrueFalse");
  console.log("TrueFalse prompt:", tf?.data?.prompt);

  const bosses = await fetch(
    `${base}/api/lessons?filters[lessonNumber][$eq]=5&filters[levelTier][$eq]=8-10&pagination[pageSize]=20&populate[course][fields][0]=slug&populate[topic][fields][0]=slug`,
    { headers: h }
  ).then((r) => r.json());

  console.log("\nAll Level 8-10 boss targetReferenceText:");
  bosses.data.forEach((b: { course?: { slug: string }; topic?: { slug: string }; targetReferenceText: string }) =>
    console.log(`- ${b.course?.slug}/${b.topic?.slug}:`, b.targetReferenceText)
  );

  const audit = await auditTrueFalsePrompts();
  console.log(`\nStrapi TrueFalse prompt audit: ${audit.ok ? "PASS" : "FAIL"} (${audit.missing.length} missing)`);
}

main().catch(console.error);
