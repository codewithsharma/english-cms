import { course1RemainingTopics } from "./content/course1-remaining";
import { course1Topic11Patches } from "./content/course1-topic11-patches";
import { course2 } from "./content/course2";
import { course3 } from "./content/course3";
import { course4 } from "./content/course4";
import { course5 } from "./content/course5";
import type { CourseTopicsLoad, FullCourseLoad, LessonContent } from "./content/types";

type MissingPrompt = {
  courseSlug: string;
  topicSlug: string;
  lessonNumber: number;
};

const auditLessons = (
  courseSlug: string,
  topicSlug: string,
  lessons: LessonContent[]
): MissingPrompt[] =>
  lessons.flatMap((lesson) => {
    const bad = (lesson.quizConfig ?? []).filter(
      (q) =>
        q.gameType === "TrueFalse" &&
        (typeof q.data?.prompt !== "string" || q.data.prompt.trim().length === 0)
    );
    return bad.length
      ? [{ courseSlug, topicSlug, lessonNumber: lesson.lessonNumber }]
      : [];
  });

const auditTopicsLoad = (payload: CourseTopicsLoad): MissingPrompt[] =>
  payload.topics.flatMap((topic) =>
    auditLessons(payload.courseSlug, topic.slug, topic.lessons)
  );

const auditFullCourse = (payload: FullCourseLoad): MissingPrompt[] =>
  payload.topics.flatMap((topic) =>
    auditLessons(payload.course.slug, topic.slug, topic.lessons)
  );

const allPayloads = [
  course1Topic11Patches,
  course1RemainingTopics,
  course2,
  course3,
  course4,
  course5,
];

const missing = allPayloads.flatMap((p) =>
  "course" in p ? auditFullCourse(p) : auditTopicsLoad(p)
);

if (missing.length) {
  console.error("TrueFalse prompt audit FAILED in source files:");
  console.error(JSON.stringify(missing, null, 2));
  process.exit(1);
}

console.log(
  `TrueFalse prompt audit PASS — all ${missing.length === 0 ? "100" : "0"} lessons checked in source files`
);
