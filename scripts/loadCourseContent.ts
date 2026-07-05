import { readFile } from "fs/promises";
import { join } from "path";
import type { CourseRecord, CourseTopicsLoad, FullCourseLoad, LessonContent, TopicContent } from "./content/types";

const STRAPI_URL = (process.env.STRAPI_URL ?? "http://localhost:1337").replace(/\/$/, "");

type StrapiEntity = {
  documentId: string;
  slug?: string;
  lessonNumber?: number;
};

type StrapiList<T> = {
  data: T[];
};

const loadToken = async (): Promise<string> => {
  if (process.env.STRAPI_API_TOKEN?.trim()) {
    return process.env.STRAPI_API_TOKEN.trim();
  }

  const tokenPath = join(process.cwd(), ".content-loader-token");
  const fromFile = await readFile(tokenPath, "utf8").catch(() => "");
  if (fromFile.trim()) {
    return fromFile.trim();
  }

  throw new Error(
    "Missing STRAPI_API_TOKEN. Restart Strapi once to auto-generate .content-loader-token, or create a Full Access token in Strapi admin."
  );
};

const strapiFetch = async <T>(
  token: string,
  path: string,
  init?: RequestInit
): Promise<T> => {
  const response = await fetch(`${STRAPI_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Strapi ${init?.method ?? "GET"} ${path} failed (${response.status}): ${body}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
};

const findCourse = async (token: string, courseSlug: string): Promise<StrapiEntity | null> => {
  const query = new URLSearchParams({
    "filters[slug][$eq]": courseSlug,
    "pagination[pageSize]": "1",
  });
  const payload = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/courses?${query.toString()}`
  );
  return payload.data[0] ?? null;
};

const requireCourse = async (token: string, courseSlug: string): Promise<StrapiEntity> => {
  const course = await findCourse(token, courseSlug);
  if (!course) {
    throw new Error(`Course not found in Strapi: ${courseSlug}`);
  }
  return course;
};

const upsertCourse = async (token: string, course: CourseRecord): Promise<StrapiEntity> => {
  const existing = await findCourse(token, course.slug);
  const body = {
    data: {
      slug: course.slug,
      title: course.title,
      description: course.description,
      order: course.order,
      unlockLevel: course.unlockLevel,
    },
  };

  if (existing) {
    await strapiFetch(token, `/api/courses/${existing.documentId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
    console.log(`Updated course: ${course.slug}`);
    return existing;
  }

  const created = await strapiFetch<{ data: StrapiEntity }>(token, "/api/courses", {
    method: "POST",
    body: JSON.stringify(body),
  });
  console.log(`Created course: ${course.slug}`);
  return created.data;
};

const findTopicBySlug = async (
  token: string,
  topicSlug: string
): Promise<StrapiEntity | null> => {
  const query = new URLSearchParams({
    "filters[slug][$eq]": topicSlug,
    "pagination[pageSize]": "1",
  });
  const payload = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/topics?${query.toString()}`
  );
  return payload.data[0] ?? null;
};

const findLesson = async (
  token: string,
  topicDocumentId: string,
  lessonNumber: number
): Promise<StrapiEntity | null> => {
  const query = new URLSearchParams({
    "filters[topic][documentId][$eq]": topicDocumentId,
    "filters[lessonNumber][$eq]": String(lessonNumber),
    "pagination[pageSize]": "1",
  });
  const payload = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/lessons?${query.toString()}`
  );
  return payload.data[0] ?? null;
};

const upsertTopic = async (
  token: string,
  courseDocumentId: string,
  topic: TopicContent
): Promise<StrapiEntity> => {
  const existing = await findTopicBySlug(token, topic.slug);
  const body = {
    data: {
      slug: topic.slug,
      title: topic.title,
      levelTier: topic.levelTier,
      order: topic.order,
      course: courseDocumentId,
    },
  };

  if (existing) {
    await strapiFetch(token, `/api/topics/${existing.documentId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
    console.log(`  Updated topic: ${topic.slug}`);
    return existing;
  }

  const created = await strapiFetch<{ data: StrapiEntity }>(token, "/api/topics", {
    method: "POST",
    body: JSON.stringify(body),
  });
  console.log(`  Created topic: ${topic.slug}`);
  return created.data;
};

const upsertLesson = async (
  token: string,
  courseDocumentId: string,
  topicDocumentId: string,
  lesson: LessonContent
): Promise<void> => {
  const existing = await findLesson(token, topicDocumentId, lesson.lessonNumber);
  const body = {
    data: {
      lessonNumber: lesson.lessonNumber,
      levelTier: lesson.levelTier,
      vocabulary: lesson.vocabulary,
      grammarPoint: lesson.grammarPoint,
      grammarExplanation: lesson.grammarExplanation,
      exampleSentences: lesson.exampleSentences,
      speakingPrompt: lesson.speakingPrompt,
      targetReferenceText: lesson.targetReferenceText,
      passThresholdUI: lesson.passThresholdUI,
      quizConfig: lesson.quizConfig,
      topic: topicDocumentId,
      course: courseDocumentId,
    },
  };

  if (existing) {
    await strapiFetch(token, `/api/lessons/${existing.documentId}`, {
      method: "PUT",
      body: JSON.stringify(body),
    });
    console.log(`    Updated lesson ${lesson.lessonNumber}`);
    return;
  }

  await strapiFetch(token, "/api/lessons", {
    method: "POST",
    body: JSON.stringify(body),
  });
  console.log(`    Created lesson ${lesson.lessonNumber}`);
};

export const loadCourseTopics = async (payload: CourseTopicsLoad): Promise<void> => {
  const token = await loadToken();
  const course = await requireCourse(token, payload.courseSlug);

  console.log(`Loading ${payload.topics.length} topic(s) into course: ${payload.courseSlug}`);

  for (const topic of payload.topics) {
    const topicEntity = await upsertTopic(token, course.documentId, topic);
    for (const lesson of topic.lessons) {
      await upsertLesson(token, course.documentId, topicEntity.documentId, lesson);
    }
  }
};

export const loadFullCourse = async (payload: FullCourseLoad): Promise<void> => {
  const token = await loadToken();
  const courseEntity = await upsertCourse(token, payload.course);
  console.log(`Loading ${payload.topics.length} topic(s) for course: ${payload.course.slug}`);

  for (const topic of payload.topics) {
    const topicEntity = await upsertTopic(token, courseEntity.documentId, topic);
    for (const lesson of topic.lessons) {
      await upsertLesson(token, courseEntity.documentId, topicEntity.documentId, lesson);
    }
  }
};

export const auditTrueFalsePrompts = async (): Promise<{
  ok: boolean;
  missing: Array<{ lessonId: string; topicSlug?: string; lessonNumber?: number }>;
}> => {
  const token = await loadToken();
  const query = new URLSearchParams({
    "pagination[pageSize]": "200",
    "populate[topic]": "true",
  });
  const payload = await strapiFetch<
    StrapiList<{
      documentId: string;
      lessonNumber: number;
      quizConfig?: Array<{ gameType: string; data?: { prompt?: string } }>;
      topic?: { slug: string };
    }>
  >(token, `/api/lessons?${query.toString()}`);

  const missing = payload.data.flatMap((lesson) => {
    const bad = (lesson.quizConfig ?? []).filter(
      (q) =>
        q.gameType === "TrueFalse" &&
        (typeof q.data?.prompt !== "string" || q.data.prompt.trim().length === 0)
    );
    return bad.length
      ? [{ lessonId: lesson.documentId, topicSlug: lesson.topic?.slug, lessonNumber: lesson.lessonNumber }]
      : [];
  });

  return { ok: missing.length === 0, missing };
};

export const verifyCourseCounts = async (
  courseSlug: string
): Promise<{ topics: number; lessons: number }> => {
  const token = await loadToken();
  const course = await requireCourse(token, courseSlug);

  const topicQuery = new URLSearchParams({
    "filters[course][documentId][$eq]": course.documentId,
    "pagination[pageSize]": "100",
  });
  const topics = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/topics?${topicQuery.toString()}`
  );

  const lessonQuery = new URLSearchParams({
    "filters[course][documentId][$eq]": course.documentId,
    "pagination[pageSize]": "100",
  });
  const lessons = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/lessons?${lessonQuery.toString()}`
  );

  return { topics: topics.data.length, lessons: lessons.data.length };
};

const listLessonsForTopic = async (
  token: string,
  topicDocumentId: string
): Promise<StrapiEntity[]> => {
  const query = new URLSearchParams({
    "filters[topic][documentId][$eq]": topicDocumentId,
    "pagination[pageSize]": "100",
  });
  const payload = await strapiFetch<StrapiList<StrapiEntity>>(
    token,
    `/api/lessons?${query.toString()}`
  );
  return payload.data;
};

export const deleteTopicBySlug = async (topicSlug: string): Promise<boolean> => {
  const token = await loadToken();
  const topic = await findTopicBySlug(token, topicSlug);
  if (!topic) {
    return false;
  }

  const lessons = await listLessonsForTopic(token, topic.documentId);
  for (const lesson of lessons) {
    await strapiFetch(token, `/api/lessons/${lesson.documentId}`, { method: "DELETE" });
    console.log(`    Deleted lesson ${lesson.lessonNumber ?? "?"} (${topicSlug})`);
  }

  await strapiFetch(token, `/api/topics/${topic.documentId}`, { method: "DELETE" });
  console.log(`  Deleted topic: ${topicSlug}`);
  return true;
};

export const deleteTopicsBySlugs = async (topicSlugs: string[]): Promise<void> => {
  console.log(`Deleting ${topicSlugs.length} retired topic(s)...`);
  for (const slug of topicSlugs) {
    const deleted = await deleteTopicBySlug(slug);
    if (!deleted) {
      console.log(`  Skipped (not found): ${slug}`);
    }
  }
};
