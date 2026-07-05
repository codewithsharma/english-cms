import type { CourseTopicsLoad } from "./types";

export const course1RemainingTopics: CourseTopicsLoad = {
  courseSlug: "job-interview-career-growth",
  topics: [
    {
      slug: "talking-about-experience-skills",
      title: "Talking About Experience & Skills",
      levelTier: "3-4",
      order: 2,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "experience",
              meaningLocal: "अनुभव",
              exampleSentence: "I have three years of experience in sales.",
            },
            {
              word: "skill",
              meaningLocal: "कौशल",
              exampleSentence: "Communication is an important skill.",
            },
            {
              word: "project",
              meaningLocal: "परियोजना",
              exampleSentence: "I led a customer support project.",
            },
            {
              word: "role",
              meaningLocal: "भूमिका / पद",
              exampleSentence: "My role was team coordinator.",
            },
          ],
          grammarPoint: "Prepositions of time (in/on/at)",
          grammarExplanation:
            "Use 'at' with clock times ('at five PM'), 'on' with days ('on Monday'), and 'in' with months and years ('in March'). Indian English often says 'on five PM' — the correct form is 'at five PM'.",
          exampleSentences: [
            "I have an interview on Monday at five in the evening.",
            "I started this role in January.",
          ],
          speakingPrompt: "I have an interview on [Day] at [Time].",
          targetReferenceText:
            "I have an interview on Monday at five in the evening",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "The meeting is on five PM.",
                correct_answer: false,
                explanation: "Use 'at' with clock times. Say: 'The meeting is at five PM.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I have an interview on Monday at five PM.",
                scrambled_words: ["Monday", "at", "interview", "five", "an", "I", "have", "on", "PM"],
                hint: "Start with 'I have'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "worked",
              meaningLocal: "काम किया (past)",
              exampleSentence: "I worked at a bank for two years.",
            },
            {
              word: "managed",
              meaningLocal: "प्रबंधन किया",
              exampleSentence: "I managed a small team.",
            },
            {
              word: "achieved",
              meaningLocal: "हासिल किया",
              exampleSentence: "I achieved my sales target.",
            },
            {
              word: "responsibility",
              meaningLocal: "ज़िम्मेदारी",
              exampleSentence: "My main responsibility was client handling.",
            },
          ],
          grammarPoint: "Past Simple",
          grammarExplanation:
            "Use past simple verbs to describe finished jobs and achievements: 'I worked', 'I managed', 'I achieved'. Do not mix with present tense when the job is clearly in the past.",
          exampleSentences: [
            "I worked at HDFC Bank for two years.",
            "I managed a team of five people.",
          ],
          speakingPrompt: "I worked at [Company] for [Duration]. I managed [Team/Task].",
          targetReferenceText:
            "I worked at HDFC Bank for two years I managed a team of five people",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "managed", match: "प्रबंधन किया" },
                  { word: "achieved", match: "हासिल किया" },
                ],
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मैंने दो साल तक काम किया।",
                answer: "I worked for two years.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "strength",
              meaningLocal: "मज़बूती / गुण",
              exampleSentence: "My strength is problem solving.",
            },
            {
              word: "weakness",
              meaningLocal: "कमज़ोरी",
              exampleSentence: "I am working on my public speaking weakness.",
            },
            {
              word: "handle",
              meaningLocal: "संभालना",
              exampleSentence: "I can handle difficult customers.",
            },
            {
              word: "support",
              meaningLocal: "सहायता",
              exampleSentence: "I supported the HR team during hiring.",
            },
          ],
          grammarPoint: "Question formation with auxiliaries",
          grammarExplanation:
            "Questions need 'do/does/did' or 'have/has': 'Do you have experience?' not 'You have experience?' Indian English often drops the auxiliary — always include it in interviews.",
          exampleSentences: [
            "Do you have experience in customer service?",
            "Did you manage projects in your last role?",
          ],
          speakingPrompt: "Do you have experience in [Field]? Did you [Past action]?",
          targetReferenceText:
            "Do you have experience in customer service Did you manage projects in your last role",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a correct interview question?",
                sentence: "You have experience in sales?",
                correct_answer: false,
                explanation: "Add the auxiliary: 'Do you have experience in sales?'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ you manage a team last year?",
                correct_word: "Did",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "goal",
              meaningLocal: "लक्ष्य",
              exampleSentence: "My career goal is to become a manager.",
            },
            {
              word: "grow",
              meaningLocal: "बढ़ना / विकास करना",
              exampleSentence: "I want to grow in this company.",
            },
            {
              word: "learn",
              meaningLocal: "सीखना",
              exampleSentence: "I will learn new tools on the job.",
            },
            {
              word: "contribute",
              meaningLocal: "योगदान देना",
              exampleSentence: "I hope to contribute to your team.",
            },
          ],
          grammarPoint: "Future Simple",
          grammarExplanation:
            "Use 'will' for plans and intentions in interviews: 'I will learn', 'I will contribute'. 'I am going to' also works, but 'will' sounds natural for career goals.",
          exampleSentences: [
            "I will learn your CRM system quickly.",
            "I will contribute to the sales team from day one.",
          ],
          speakingPrompt: "I will learn [Skill]. I will contribute to [Team/Goal].",
          targetReferenceText:
            "I will learn your CRM system quickly I will contribute to the sales team from day one",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["will", "learn", "contribute", "worked"],
                odd: "worked",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I will contribute to your team.",
                scrambled_words: ["team", "contribute", "your", "I", "will", "to"],
                hint: "Start with 'I will'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "background",
              meaningLocal: "पृष्ठभूमि",
              exampleSentence: "Let me summarize my professional background.",
            },
            {
              word: "qualified",
              meaningLocal: "योग्य",
              exampleSentence: "I am qualified for this role.",
            },
            {
              word: "relevant",
              meaningLocal: "प्रासंगिक",
              exampleSentence: "My experience is relevant to this job.",
            },
            {
              word: "confident",
              meaningLocal: "आत्मविश्वासी",
              exampleSentence: "I am confident I can handle this role.",
            },
          ],
          grammarPoint: "Combining experience, skills, and future goals",
          grammarExplanation:
            "Boss lesson: combine past roles, skills, and future intentions in one fluent answer — the pattern interviewers expect when they say 'Tell me about your experience.'",
          exampleSentences: [
            "I worked at HDFC Bank and managed a team.",
            "I will contribute my customer service skills to your company.",
          ],
          speakingPrompt:
            "Summarize your experience: past role, key skill, interview time, and how you will contribute.",
          targetReferenceText:
            "I worked at HDFC Bank for two years I managed a team my strength is problem solving I have an interview on Monday at five in the evening I will contribute to your sales team",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मेरा अनुभव इस नौकरी के लिए प्रासंगिक है।",
                answer: "My experience is relevant to this job.",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a boss-lesson summary?",
                sentence: "I have interview on Monday on five PM.",
                correct_answer: false,
                explanation: "Use 'an interview on Monday at five PM'.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "handling-tough-questions",
      title: "Handling Tough Questions",
      levelTier: "5-7",
      order: 3,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "challenge",
              meaningLocal: "चुनौती",
              exampleSentence: "I faced a big challenge at work.",
            },
            {
              word: "deadline",
              meaningLocal: "अंतिम तिथि",
              exampleSentence: "We had a tight deadline last month.",
            },
            {
              word: "pressure",
              meaningLocal: "दबाव",
              exampleSentence: "I work well under pressure.",
            },
            {
              word: "resolve",
              meaningLocal: "हल करना",
              exampleSentence: "I resolved the issue with the client.",
            },
          ],
          grammarPoint: "Present Perfect vs Past Simple",
          grammarExplanation:
            "Use present perfect for life experience without a finished time: 'I have handled difficult clients.' Use past simple with a finished time: 'I handled a crisis last year.' Indian English often says 'I have seen that yesterday' — use past simple with 'yesterday'.",
          exampleSentences: [
            "I have handled angry customers many times.",
            "I resolved a major complaint last quarter.",
          ],
          speakingPrompt: "I have [Life experience]. I [Past action] last [Time period].",
          targetReferenceText:
            "I have handled angry customers many times I resolved a major complaint last quarter",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I have seen that movie yesterday.",
                correct_answer: false,
                explanation: "With 'yesterday', use past simple: 'I saw that movie yesterday.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I have handled difficult clients before.",
                scrambled_words: ["clients", "handled", "I", "difficult", "have", "before"],
                hint: "Start with 'I have'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "currently",
              meaningLocal: "वर्तमान में",
              exampleSentence: "I am currently leading a project.",
            },
            {
              word: "ongoing",
              meaningLocal: "चल रहा",
              exampleSentence: "This is an ongoing assignment.",
            },
            {
              word: "improve",
              meaningLocal: "सुधारना",
              exampleSentence: "I am improving my English every day.",
            },
            {
              word: "focus",
              meaningLocal: "ध्यान केंद्रित करना",
              exampleSentence: "I am focusing on client retention.",
            },
          ],
          grammarPoint: "Present Perfect Continuous",
          grammarExplanation:
            "Use present perfect continuous for actions that started in the past and continue now: 'I have been working here since 2019.' Indian English often says 'I am working here since 2019' — use 'I have been working here since 2019'.",
          exampleSentences: [
            "I have been working in sales for five years.",
            "I have been improving my presentation skills recently.",
          ],
          speakingPrompt: "I have been [Verb+ing] for [Duration]. I have been [Verb+ing] recently.",
          targetReferenceText:
            "I have been working in sales for five years I have been improving my presentation skills recently",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am working here since two thousand nineteen.",
                correct_answer: false,
                explanation: "Use present perfect continuous: 'I have been working here since 2019.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "ongoing", match: "चल रहा" },
                  { word: "currently", match: "वर्तमान में" },
                ],
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "clarify",
              meaningLocal: "स्पष्ट करना",
              exampleSentence: "Could you clarify the question, please?",
            },
            {
              word: "repeat",
              meaningLocal: "दोहराना",
              exampleSentence: "Could you repeat that, please?",
            },
            {
              word: "moment",
              meaningLocal: "पल / क्षण",
              exampleSentence: "May I take a moment to think?",
            },
            {
              word: "honest",
              meaningLocal: "ईमानदार",
              exampleSentence: "To be honest, I need more training in that area.",
            },
          ],
          grammarPoint: "Modals for polite requests",
          grammarExplanation:
            "In tough interview moments, use polite modals: 'Could you...?', 'May I...?', 'Would you mind...?' They sound professional and give you time to think.",
          exampleSentences: [
            "Could you clarify what you mean by leadership?",
            "May I take a moment before I answer?",
          ],
          speakingPrompt: "Could you [Request]? May I [Request]?",
          targetReferenceText:
            "Could you clarify what you mean by leadership May I take a moment before I answer",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ I take a moment to think?",
                correct_word: "May",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आप सवाल दोहरा सकते हैं?",
                answer: "Could you repeat the question?",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "if",
              meaningLocal: "अगर",
              exampleSentence: "If I get this job, I will relocate.",
            },
            {
              word: "when",
              meaningLocal: "जब",
              exampleSentence: "When I finish training, I will take on more work.",
            },
            {
              word: "prepare",
              meaningLocal: "तैयार करना",
              exampleSentence: "I always prepare examples before interviews.",
            },
            {
              word: "situation",
              meaningLocal: "स्थिति",
              exampleSentence: "I stay calm in difficult situations.",
            },
          ],
          grammarPoint: "First/Zero Conditionals",
          grammarExplanation:
            "Zero conditional for general truths: 'If I prepare, I perform well.' First conditional for real future outcomes: 'If I get this role, I will relocate.' Use present + will for interview hypotheticals that could happen.",
          exampleSentences: [
            "If I prepare well, I answer confidently.",
            "If I get this job, I will move to Bangalore.",
          ],
          speakingPrompt: "If I [Condition], I [Result]. If I get this job, I will [Action].",
          targetReferenceText:
            "If I prepare well I answer confidently If I get this job I will move to Bangalore",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["if", "when", "will", "went"],
                odd: "went",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I get this job, I will relocate.",
                scrambled_words: ["relocate", "I", "job", "will", "this", "If", "get", "I"],
                hint: "Start with 'If I'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "weakness",
              meaningLocal: "कमज़ोरी",
              exampleSentence: "My weakness is public speaking, but I am improving.",
            },
            {
              word: "mistake",
              meaningLocal: "गलती",
              exampleSentence: "I learned from a mistake early in my career.",
            },
            {
              word: "failure",
              meaningLocal: "असफलता",
              exampleSentence: "I do not fear failure; I learn from it.",
            },
            {
              word: "calm",
              meaningLocal: "शांत",
              exampleSentence: "I stay calm under interview pressure.",
            },
          ],
          grammarPoint: "Combining tough-question strategies",
          grammarExplanation:
            "Boss lesson: answer a difficult question by combining experience (present perfect), ongoing improvement (present perfect continuous), polite requests (modals), and a conditional plan.",
          exampleSentences: [
            "I have handled pressure before, and I have been improving my communication skills.",
            "If I join your team, I will ask clarifying questions when needed.",
          ],
          speakingPrompt:
            "Answer a tough question: past experience, ongoing improvement, polite clarification, and a conditional commitment.",
          targetReferenceText:
            "I have handled angry customers many times I have been improving my communication skills Could you clarify the question May I take a moment If I get this job I will relocate",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a strong tough-question response?",
                sentence: "I am working here since two thousand nineteen and I have saw that yesterday.",
                correct_answer: false,
                explanation:
                  "Use 'I have been working here since 2019' and past simple with 'yesterday'.",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "clarify", match: "स्पष्ट करना" },
                  { word: "calm", match: "शांत" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      slug: "asking-the-interviewer-questions",
      title: "Asking the Interviewer Questions",
      levelTier: "8-10",
      order: 4,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "culture",
              meaningLocal: "संस्कृति / माहौल",
              exampleSentence: "Could you describe the team culture?",
            },
            {
              word: "growth",
              meaningLocal: "विकास",
              exampleSentence: "What growth opportunities does this role offer?",
            },
            {
              word: "expect",
              meaningLocal: "अपेक्षा करना",
              exampleSentence: "What do you expect in the first ninety days?",
            },
            {
              word: "success",
              meaningLocal: "सफलता",
              exampleSentence: "How do you measure success in this role?",
            },
          ],
          grammarPoint: "Second Conditionals",
          grammarExplanation:
            "Use second conditional for polite, hypothetical questions: 'If I joined the team, what would my first project be?' Indian English often says 'If I was you' — in formal English use 'If I were you'.",
          exampleSentences: [
            "If I joined your team, what would my first task be?",
            "If I were in this role, how would success be measured?",
          ],
          speakingPrompt: "If I joined [Team], what would [Hypothetical outcome]?",
          targetReferenceText:
            "If I joined your team what would my first task be If I were in this role how would success be measured",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was you, I would ask about growth.",
                correct_answer: false,
                explanation: "Use 'If I were you' in formal English.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I joined your team, what would I do first?",
                scrambled_words: ["first", "I", "what", "team", "joined", "would", "do", "If", "your"],
                hint: "Start with 'If I'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "promoted",
              meaningLocal: "पदोन्नत",
              exampleSentence: "She had been promoted before she moved to Mumbai.",
            },
            {
              word: "completed",
              meaningLocal: "पूरा किया",
              exampleSentence: "I had completed the training before the project started.",
            },
            {
              word: "transition",
              meaningLocal: "बदलाव / संक्रमण",
              exampleSentence: "The transition to remote work was smooth.",
            },
            {
              word: "timeline",
              meaningLocal: "समयसीमा",
              exampleSentence: "What is the hiring timeline?",
            },
          ],
          grammarPoint: "Past Perfect",
          grammarExplanation:
            "Past perfect shows which past action happened first: 'I had completed the training before the interview.' Use it when explaining career sequence to an interviewer.",
          exampleSentences: [
            "I had finished my certification before I applied.",
            "What had previous hires done in their first month?",
          ],
          speakingPrompt: "I had [Past action] before I [Later action].",
          targetReferenceText:
            "I had finished my certification before I applied What is the hiring timeline",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "I ___ completed the course before I applied.",
                correct_word: "had",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "भर्ती की समयसीमा क्या है?",
                answer: "What is the hiring timeline?",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "decision",
              meaningLocal: "फ़ैसला",
              exampleSentence: "How are hiring decisions made here?",
            },
            {
              word: "feedback",
              meaningLocal: "प्रतिक्रिया",
              exampleSentence: "Is regular feedback given to new hires?",
            },
            {
              word: "process",
              meaningLocal: "प्रक्रिया",
              exampleSentence: "Could you explain the interview process?",
            },
            {
              word: "selected",
              meaningLocal: "चुना गया",
              exampleSentence: "When will candidates be selected?",
            },
          ],
          grammarPoint: "Passive voice",
          grammarExplanation:
            "Passive voice focuses on the action, not the actor — useful in formal questions: 'How are decisions made?' instead of 'How do you make decisions?' Sounds professional in interviews.",
          exampleSentences: [
            "How are hiring decisions made at your company?",
            "When will candidates be selected for the next round?",
          ],
          speakingPrompt: "How are [Decisions] made? When will [Action] be [Past participle]?",
          targetReferenceText:
            "How are hiring decisions made at your company When will candidates be selected for the next round",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["made", "selected", "given", "make"],
                odd: "make",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "feedback", match: "प्रतिक्रिया" },
                  { word: "process", match: "प्रक्रिया" },
                ],
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "mentioned",
              meaningLocal: "उल्लेख किया",
              exampleSentence: "You mentioned flexible working hours.",
            },
            {
              word: "explained",
              meaningLocal: "समझाया",
              exampleSentence: "You explained the team structure clearly.",
            },
            {
              word: "asked",
              meaningLocal: "पूछा",
              exampleSentence: "You asked about my experience.",
            },
            {
              word: "said",
              meaningLocal: "कहा",
              exampleSentence: "You said the role involves travel.",
            },
          ],
          grammarPoint: "Reported speech",
          grammarExplanation:
            "Reported speech repeats what someone said: 'You mentioned that the role involves travel.' Shift tenses back when reporting past conversation — shows active listening in interviews.",
          exampleSentences: [
            "You mentioned that the team works across time zones.",
            "You said the role involves client visits.",
          ],
          speakingPrompt: "You mentioned that [Clause]. You said [Clause].",
          targetReferenceText:
            "You mentioned that the team works across time zones You said the role involves client visits",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct reported speech?",
                sentence: "You mentioned the team works across time zones.",
                correct_answer: true,
                explanation: "This correctly reports what the interviewer said.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "You said the role involves travel.",
                scrambled_words: ["travel", "role", "the", "involves", "You", "said"],
                hint: "Start with 'You said'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "opportunity",
              meaningLocal: "अवसर",
              exampleSentence: "This role sounds like a great opportunity.",
            },
            {
              word: "curious",
              meaningLocal: "जिज्ञासु",
              exampleSentence: "I am curious about the team culture.",
            },
            {
              word: "insight",
              meaningLocal: "अंतर्दृष्टि",
              exampleSentence: "Could you share insight into daily work?",
            },
            {
              word: "closing",
              meaningLocal: "समापन",
              exampleSentence: "Before we finish, I have a few questions.",
            },
          ],
          grammarPoint: "Combining interviewer questions (advanced register)",
          grammarExplanation:
            "Boss lesson: close the interview with two professional questions — a hypothetical about joining and a passive question about how decisions are made.",
          exampleSentences: [
            "If I joined your team, what would my first task be?",
            "How are hiring decisions made at your company?",
          ],
          speakingPrompt:
            "Close with two questions: a hypothetical about joining the team, and how hiring decisions are made.",
          targetReferenceText:
            "If I joined your team what would my first task be How are hiring decisions made at your company",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आप टीम संस्कृति के बारे में बता सकते हैं?",
                answer: "Could you describe the team culture?",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was in this role, how success is measured?",
                correct_answer: false,
                explanation: "Use 'If I were in this role, how would success be measured?'",
              },
            },
          ],
        },
      ],
    },
  ],
};
