import type { CourseTopicsLoad } from "./types";

/** Patches for Topic 1.1 — fixes TrueFalse prompts and boss passThresholdUI in Strapi. */
export const course1Topic11Patches: CourseTopicsLoad = {
  courseSlug: "job-interview-career-growth",
  topics: [
    {
      slug: "introducing-yourself-background",
      title: "Introducing Yourself & Background",
      levelTier: "1-2",
      order: 1,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "1-2",
          vocabulary: [
            { word: "name", meaningLocal: "नाम", exampleSentence: "My name is Rahul." },
            { word: "from", meaningLocal: "से / कहाँ का", exampleSentence: "I am from Mumbai." },
            { word: "city", meaningLocal: "शहर", exampleSentence: "Mumbai is a big city." },
            { word: "live", meaningLocal: "रहना", exampleSentence: "I live in Delhi." },
          ],
          grammarPoint: "Verb 'to be' - basic intro",
          grammarExplanation:
            "Use 'I am' to introduce yourself. Example: 'I am Rahul.' Use 'I am from' for your hometown.",
          exampleSentences: ["Hi, my name is Rahul.", "I am from Mumbai."],
          speakingPrompt: "Hi, my name is [Name]. I am from [City].",
          targetReferenceText: "Hi my name is Rahul I am from Mumbai",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "My name Rahul.",
                correct_answer: false,
                explanation: "Use 'to be': 'My name is Rahul.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "My name is Rahul.",
                scrambled_words: ["Rahul", "name", "My", "is"],
                hint: "Start with 'My'",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "1-2",
          vocabulary: [
            { word: "work", meaningLocal: "काम करना", exampleSentence: "I work at a software company." },
            { word: "job", meaningLocal: "नौकरी", exampleSentence: "I have a new job." },
            { word: "company", meaningLocal: "कंपनी", exampleSentence: "My company is in Bangalore." },
            { word: "experience", meaningLocal: "अनुभव", exampleSentence: "I have two years of experience." },
          ],
          grammarPoint: "Present simple for work",
          grammarExplanation:
            "Use present simple for current jobs: 'I work at...' not 'I am working at...' for permanent roles. Indian English often overuses continuous: 'I am having a car' — say 'I have a car' or 'I work at a company'.",
          exampleSentences: [
            "I work at a software company.",
            "I am a developer.",
          ],
          speakingPrompt: "I work at [Company]. I am a [Role].",
          targetReferenceText: "I work at a software company I am a developer",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am having a car.",
                correct_answer: false,
                explanation: "Use 'I have a car' for possession, not 'I am having'.",
              },
            },
            {
              gameType: "WordMatch",
              data: { pairs: [{ word: "work", match: "काम करना" }] },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "1-2",
          vocabulary: [
            { word: "introduce", meaningLocal: "परिचय देना", exampleSentence: "Let me introduce myself." },
            { word: "background", meaningLocal: "पृष्ठभूमि", exampleSentence: "Here is my background." },
            {
              word: "professional",
              meaningLocal: "पेशेवर",
              exampleSentence: "I have a professional background in IT.",
            },
            { word: "skills", meaningLocal: "कौशल", exampleSentence: "My skills include communication and teamwork." },
          ],
          grammarPoint: "Full self-introduction",
          grammarExplanation:
            "Combine name, origin, age, work, and education into one fluent introduction.",
          exampleSentences: [
            "Hi, my name is Rahul. I am from Mumbai.",
            "I work as a developer and I studied computer science.",
          ],
          speakingPrompt:
            "Introduce yourself: name, city, age, languages, job, and education.",
          targetReferenceText:
            "Hi my name is Rahul I am from Mumbai I am twenty four years old I speak Hindi and English I work as a developer I studied computer science",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: { phrase: "मेरा नाम राहुल है।", answer: "My name is Rahul." },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "Let me introduce myself.",
                scrambled_words: ["myself", "introduce", "Let", "me"],
                hint: "Start with 'Let'",
              },
            },
          ],
        },
      ],
    },
  ],
};
