import type { Core } from '@strapi/strapi';

const enablePublicReadPermissions = async (strapi: Core.Strapi) => {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' },
  });

  if (!publicRole) {
    strapi.log.warn('Public role not found — skipping permission setup');
    return;
  }

  const actions = [
    'api::course.course.find',
    'api::course.course.findOne',
    'api::topic.topic.find',
    'api::topic.topic.findOne',
    'api::lesson.lesson.find',
    'api::lesson.lesson.findOne',
  ];

  for (const action of actions) {
    const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: { role: publicRole.id, action },
    });

    if (existing) {
      await strapi.db.query('plugin::users-permissions.permission').update({
        where: { id: existing.id },
        data: { enabled: true },
      });
    } else {
      await strapi.db.query('plugin::users-permissions.permission').create({
        data: { action, role: publicRole.id, enabled: true },
      });
    }
  }

  strapi.log.info('Enabled public read permissions for Course, Topic, Lesson APIs');
};

const seedTopic11IfEmpty = async (strapi: Core.Strapi) => {
  const existing = await strapi.documents('api::course.course').findMany({
    filters: { slug: 'job-interview-career-growth' },
    limit: 1,
  });

  if (existing.length > 0) {
    strapi.log.info('Course 1 seed already present — skipping');
    return;
  }

  const course = await strapi.documents('api::course.course').create({
    data: {
      slug: 'job-interview-career-growth',
      title: 'The Job Interview & Career Growth',
      description:
        'Build confidence for job interviews and professional conversations in English.',
      order: 1,
      unlockLevel: 1,
    },
  });

  const topic = await strapi.documents('api::topic.topic').create({
    data: {
      slug: 'introducing-yourself-background',
      title: 'Introducing Yourself & Background',
      levelTier: '1-2',
      order: 1,
      course: course.documentId,
    },
  });

  const lessons = [
    {
      lessonNumber: 1,
      levelTier: '1-2',
      vocabulary: [
        { word: 'name', meaningLocal: 'नाम', exampleSentence: 'My name is Rahul.' },
        { word: 'from', meaningLocal: 'से / कहाँ का', exampleSentence: 'I am from Mumbai.' },
        { word: 'city', meaningLocal: 'शहर', exampleSentence: 'Mumbai is a big city.' },
        { word: 'live', meaningLocal: 'रहना', exampleSentence: 'I live in Delhi.' },
      ],
      grammarPoint: "Verb 'to be' - basic intro",
      grammarExplanation:
        "Use 'I am' to introduce yourself. Example: 'I am Rahul.' Use 'I am from' for your hometown.",
      exampleSentences: [
        'Hi, my name is Rahul.',
        'I am from Mumbai.',
        'I live in Mumbai.',
      ],
      speakingPrompt: 'Hi, my name is [Name]. I am from [City].',
      targetReferenceText: 'Hi my name is Rahul I am from Mumbai',
      passThresholdUI: null,
      quizConfig: [
        {
          gameType: 'TrueFalse',
          data: { prompt: 'Placeholder true/false question', correct_answer: true },
        },
        {
          gameType: 'SentenceScramble',
          data: {
            correct_sentence: 'My name is Rahul.',
            scrambled_words: ['Rahul', 'name', 'My', 'is'],
            hint: "Start with 'My'",
          },
        },
      ],
    },
    {
      lessonNumber: 2,
      levelTier: '1-2',
      vocabulary: [
        {
          word: 'years old',
          meaningLocal: 'वर्ष का / उम्र',
          exampleSentence: 'I am twenty-four years old.',
        },
        { word: 'speak', meaningLocal: 'बोलना', exampleSentence: 'I speak Hindi and English.' },
        { word: 'Hindi', meaningLocal: 'हिंदी', exampleSentence: 'I speak Hindi at home.' },
        { word: 'English', meaningLocal: 'अंग्रेज़ी', exampleSentence: 'I speak English at work.' },
      ],
      grammarPoint: "Age with 'to be', not 'to have'",
      grammarExplanation:
        "In English, age uses 'I am X years old', not 'I have X years'. Say 'I am 24 years old.'",
      exampleSentences: [
        'I am twenty-four years old.',
        'I speak Hindi and English.',
        'I am 24 years old.',
      ],
      speakingPrompt: 'I am [Age] years old. I speak Hindi and English.',
      targetReferenceText: 'I am twenty four years old I speak Hindi and English',
      passThresholdUI: null,
      quizConfig: [
        {
          gameType: 'TrueFalse',
          data: {
            prompt: 'Is this correct English?',
            sentence: 'I have 24 years.',
            correct_answer: false,
            explanation:
              "Use 'I am' for age, not 'I have'. Say: 'I am 24 years old.'",
          },
        },
        {
          gameType: 'SentenceScramble',
          data: {
            correct_sentence: 'I am twenty-four years old.',
            scrambled_words: ['old', 'twenty-four', 'am', 'I', 'years'],
            hint: "Start with the subject 'I'",
          },
        },
      ],
    },
    {
      // DRAFT PLACEHOLDER — refine in Strapi admin before production sync
      lessonNumber: 3,
      levelTier: '1-2',
      vocabulary: [
        { word: 'work', meaningLocal: 'काम करना', exampleSentence: 'I work at a software company.' },
        { word: 'job', meaningLocal: 'नौकरी', exampleSentence: 'I have a new job.' },
        { word: 'company', meaningLocal: 'कंपनी', exampleSentence: 'My company is in Bangalore.' },
        {
          word: 'experience',
          meaningLocal: 'अनुभव',
          exampleSentence: 'I have two years of experience.',
        },
      ],
      grammarPoint: 'Present simple for work',
      grammarExplanation:
        "Use present simple to describe your current job: 'I work at...' or 'I am a...'",
      exampleSentences: [
        'I work at a software company.',
        'I am a developer.',
        'I have two years of experience.',
      ],
      speakingPrompt: 'I work at [Company]. I am a [Role].',
      targetReferenceText: 'I work at a software company I am a developer',
      passThresholdUI: null,
      quizConfig: [
        { gameType: 'TrueFalse', data: { prompt: 'DRAFT placeholder', correct_answer: true } },
        {
          gameType: 'WordMatch',
          data: { pairs: [{ word: 'work', match: 'काम करना' }] },
        },
      ],
    },
    {
      // DRAFT PLACEHOLDER — refine in Strapi admin before production sync
      lessonNumber: 4,
      levelTier: '1-2',
      vocabulary: [
        { word: 'study', meaningLocal: 'पढ़ाई करना', exampleSentence: 'I studied computer science.' },
        { word: 'degree', meaningLocal: 'डिग्री', exampleSentence: "I have a bachelor's degree." },
        { word: 'university', meaningLocal: 'विश्वविद्यालय', exampleSentence: 'I went to Delhi University.' },
        { word: 'graduate', meaningLocal: 'स्नातक', exampleSentence: 'I graduated in 2020.' },
      ],
      grammarPoint: 'Past simple for education',
      grammarExplanation:
        "Use past simple for completed education: 'I studied...' or 'I graduated in...'",
      exampleSentences: [
        'I studied computer science.',
        'I graduated in 2020.',
        "I have a bachelor's degree.",
      ],
      speakingPrompt: 'I studied [Subject]. I graduated in [Year].',
      targetReferenceText: 'I studied computer science I graduated in twenty twenty',
      passThresholdUI: null,
      quizConfig: [
        {
          gameType: 'DragTheWord',
          data: { sentence: 'I ___ computer science.', correct_word: 'studied' },
        },
        {
          gameType: 'OddOneOut',
          data: { words: ['studied', 'graduated', 'running', 'learned'], odd: 'running' },
        },
      ],
    },
    {
      // DRAFT PLACEHOLDER — refine in Strapi admin before production sync
      lessonNumber: 5,
      levelTier: '1-2',
      vocabulary: [
        { word: 'introduce', meaningLocal: 'परिचय देना', exampleSentence: 'Let me introduce myself.' },
        { word: 'background', meaningLocal: 'पृष्ठभूमि', exampleSentence: 'Here is my background.' },
        {
          word: 'professional',
          meaningLocal: 'पेशेवर',
          exampleSentence: 'I have a professional background in IT.',
        },
        { word: 'skills', meaningLocal: 'कौशल', exampleSentence: 'My skills include communication and teamwork.' },
      ],
      grammarPoint: 'Full self-introduction',
      grammarExplanation:
        'Combine name, origin, age, work, and education into one fluent introduction.',
      exampleSentences: [
        'Hi, my name is Rahul. I am from Mumbai.',
        'I am twenty-four years old and I speak Hindi and English.',
        'I work as a developer with two years of experience.',
      ],
      speakingPrompt:
        'Introduce yourself: name, city, age, languages, job, and education.',
      targetReferenceText:
        'Hi my name is Rahul I am from Mumbai I am twenty four years old I speak Hindi and English I work as a developer I studied computer science',
      passThresholdUI: 70,
      quizConfig: [
        {
          gameType: 'TranslatePhrase',
          data: { phrase: 'मेरा नाम राहुल है।', answer: 'My name is Rahul.' },
        },
        {
          gameType: 'SentenceScramble',
          data: {
            correct_sentence: 'Let me introduce myself.',
            scrambled_words: ['myself', 'introduce', 'Let', 'me'],
            hint: "Start with 'Let'",
          },
        },
      ],
    },
  ];

  for (const lesson of lessons) {
    await strapi.documents('api::lesson.lesson').create({
      data: {
        ...lesson,
        topic: topic.documentId,
        course: course.documentId,
      },
    });
  }

  strapi.log.info('Seeded Course 1 / Topic 1.1 with 5 lessons');
};

const ensureContentLoaderToken = async (strapi: Core.Strapi) => {
  const { writeFile, readFile } = await import('fs/promises');
  const { join } = await import('path');
  const tokenPath = join(process.cwd(), '.content-loader-token');

  try {
    const existing = await readFile(tokenPath, 'utf8');
    if (existing.trim()) {
      return;
    }
  } catch {
    // create below
  }

  try {
    const tokenService = strapi.service('admin::api-token') as {
      create: (input: {
        name: string;
        description?: string;
        type: 'full-access' | 'read-only' | 'custom';
        lifespan?: number | null;
      }) => Promise<{ accessKey: string }>;
    };

    const created = await tokenService.create({
      name: 'content-loader',
      description: 'Full access for local curriculum loading scripts',
      type: 'full-access',
      lifespan: null,
    });

    await writeFile(tokenPath, created.accessKey, { mode: 0o600 });
    strapi.log.info(`Wrote content loader API token to ${tokenPath}`);
  } catch (err) {
    strapi.log.warn(
      'Could not auto-create content loader token — set STRAPI_API_TOKEN or create one in Strapi admin'
    );
    strapi.log.warn(err);
  }
};

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    await enablePublicReadPermissions(strapi);
    await seedTopic11IfEmpty(strapi);
    await ensureContentLoaderToken(strapi);
  },
};
