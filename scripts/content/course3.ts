import type { FullCourseLoad } from "./types";

export const course3: FullCourseLoad = {
  course: {
    slug: "professional-workplace",
    title: "The Professional Workplace",
    description: "English for office routines, meetings, calls, and formal email.",
    order: 3,
    unlockLevel: 1,
  },
  topics: [
    {
      slug: "office-routines-setup",
      title: "Office Routines & Setup",
      levelTier: "1-2",
      order: 1,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "desk",
              meaningLocal: "मेज़ / डेस्क",
              exampleSentence: "My desk is near the window.",
            },
            {
              word: "office",
              meaningLocal: "कार्यालय",
              exampleSentence: "I work in a small office.",
            },
            {
              word: "colleague",
              meaningLocal: "सहकर्मी",
              exampleSentence: "My colleague helped me today.",
            },
            {
              word: "department",
              meaningLocal: "विभाग",
              exampleSentence: "I am in the HR department.",
            },
          ],
          grammarPoint: "Verb 'to be' in the office",
          grammarExplanation:
            "Use 'I am', 'he/she is', and 'they are' to describe roles and locations at work: 'I am the new assistant.' Indian English often drops 'a': 'I am new assistant' — say 'I am a new assistant.'",
          exampleSentences: [
            "I am the new admin assistant.",
            "She is my team lead.",
          ],
          speakingPrompt: "I am [Role]. She/He is [Role].",
          targetReferenceText:
            "I am the new admin assistant She is my team lead",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am new assistant in HR department.",
                correct_answer: false,
                explanation: "Use articles: 'I am a new assistant in the HR department.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I am the new admin assistant.",
                scrambled_words: ["assistant", "admin", "the", "new", "I", "am"],
                hint: "Start with 'I am'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "printer",
              meaningLocal: "प्रिंटर",
              exampleSentence: "The printer is in the corner.",
            },
            {
              word: "meeting room",
              meaningLocal: "मीटिंग रूम",
              exampleSentence: "We have a meeting room on this floor.",
            },
            {
              word: "badge",
              meaningLocal: "पहचान पत्र / बैज",
              exampleSentence: "I need an ID badge for the building.",
            },
            {
              word: "floor",
              meaningLocal: "मंज़िल / फ़्लोर",
              exampleSentence: "Our team sits on the second floor.",
            },
          ],
          grammarPoint: "Articles (a / an / the)",
          grammarExplanation:
            "Use 'a/an' for one of many ('a printer', 'an ID badge') and 'the' when both people know which thing you mean ('the meeting room', 'the printer'). Indian English often skips articles: 'Printer is not working' — say 'The printer is not working.'",
          exampleSentences: [
            "The printer is next to the pantry.",
            "I need an ID badge for the office.",
          ],
          speakingPrompt: "The [Known item] is [Location]. I need a/an [Item].",
          targetReferenceText:
            "The printer is next to the pantry I need an ID badge for the office",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "Printer is not working today.",
                correct_answer: false,
                explanation: "Use 'the' when you mean a specific printer: 'The printer is not working today.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "We have ___ meeting room on this floor.",
                correct_word: "a",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "start",
              meaningLocal: "शुरू करना",
              exampleSentence: "I start work at nine AM.",
            },
            {
              word: "finish",
              meaningLocal: "खत्म करना",
              exampleSentence: "I usually finish at six PM.",
            },
            {
              word: "break",
              meaningLocal: "विराम / ब्रेक",
              exampleSentence: "We take a short break at noon.",
            },
            {
              word: "routine",
              meaningLocal: "दिनचर्या",
              exampleSentence: "My daily routine is simple.",
            },
          ],
          grammarPoint: "Present simple vs present continuous",
          grammarExplanation:
            "Use present simple for regular office routines: 'I start at nine.' Use present continuous for temporary actions now: 'I am setting up my desk today.' Indian English often says 'I am working here since Monday' for a routine — use present simple for fixed schedules.",
          exampleSentences: [
            "I start work at nine every day.",
            "I am setting up my desk today.",
          ],
          speakingPrompt: "I start work at [Time]. I am [Temporary action] today.",
          targetReferenceText:
            "I start work at nine every day I am setting up my desk today",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a daily routine?",
                sentence: "I am starting work at nine every day.",
                correct_answer: false,
                explanation: "Use present simple for routines: 'I start work at nine every day.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "routine", match: "दिनचर्या" },
                  { word: "break", match: "विराम / ब्रेक" },
                ],
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "he",
              meaningLocal: "वह (पुरुष)",
              exampleSentence: "He is our office manager.",
            },
            {
              word: "she",
              meaningLocal: "वह (स्त्री)",
              exampleSentence: "She sits next to me.",
            },
            {
              word: "they",
              meaningLocal: "वे",
              exampleSentence: "They work in accounts.",
            },
            {
              word: "we",
              meaningLocal: "हम",
              exampleSentence: "We share one printer.",
            },
          ],
          grammarPoint: "Subject pronouns at work",
          grammarExplanation:
            "Use 'he', 'she', 'they', and 'we' instead of repeating names: 'She is my manager' not 'Priya is my manager, Priya sits upstairs.' Indian English sometimes uses 'he/she' incorrectly — match the pronoun to the person.",
          exampleSentences: [
            "He is our IT support contact.",
            "We share the meeting room with marketing.",
          ],
          speakingPrompt: "He/She is [Role]. We/They [Office fact].",
          targetReferenceText:
            "He is our IT support contact We share the meeting room with marketing",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["he", "she", "they", "desk"],
                odd: "desk",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "वे अकाउंट्स में काम करते हैं।",
                answer: "They work in accounts.",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "welcome",
              meaningLocal: "स्वागत",
              exampleSentence: "Welcome to our office.",
            },
            {
              word: "setup",
              meaningLocal: "सेटअप / व्यवस्था",
              exampleSentence: "My desk setup is almost done.",
            },
            {
              word: "orientation",
              meaningLocal: "परिचय / ओरिएंटेशन",
              exampleSentence: "We have an orientation session today.",
            },
            {
              word: "workspace",
              meaningLocal: "कार्यस्थान",
              exampleSentence: "This is my new workspace.",
            },
          ],
          grammarPoint: "Combining office introduction and setup",
          grammarExplanation:
            "Boss lesson: introduce your role, describe your workspace, mention a routine, and refer to colleagues with pronouns — the pattern managers expect on day one.",
          exampleSentences: [
            "I am the new admin assistant on the second floor.",
            "I am setting up my desk and we share a printer.",
          ],
          speakingPrompt:
            "Introduce your role, location, daily start time, and one colleague or team detail.",
          targetReferenceText:
            "I am the new admin assistant on the second floor I start work at nine every day I am setting up my desk today He is our IT support contact We share the meeting room with marketing",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a strong first-day introduction?",
                sentence: "I am new assistant Printer is near pantry I am starting work at nine every day.",
                correct_answer: false,
                explanation: "Use articles and present simple for routines: 'I am a new assistant. The printer is near the pantry. I start work at nine every day.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I am the new admin assistant.",
                scrambled_words: ["assistant", "admin", "the", "new", "I", "am"],
                hint: "Start with 'I am'",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "meetings-updates",
      title: "Meetings & Updates",
      levelTier: "3-4",
      order: 2,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "meeting",
              meaningLocal: "बैठक / मीटिंग",
              exampleSentence: "We have a team meeting on Tuesday.",
            },
            {
              word: "agenda",
              meaningLocal: "कार्यसूची",
              exampleSentence: "Please check the agenda before the meeting.",
            },
            {
              word: "schedule",
              meaningLocal: "समय-सारिणी",
              exampleSentence: "The meeting is scheduled for three PM.",
            },
            {
              word: "attend",
              meaningLocal: "शामिल होना",
              exampleSentence: "All team leads will attend.",
            },
          ],
          grammarPoint: "Prepositions of time (in / on / at)",
          grammarExplanation:
            "Use 'at' with clock times ('at three PM'), 'on' with days ('on Tuesday'), and 'in' with months ('in March'). Indian English often says 'on three PM' — the correct form is 'at three PM'.",
          exampleSentences: [
            "The team meeting is on Tuesday at three PM.",
            "We will review the agenda in the morning.",
          ],
          speakingPrompt: "The meeting is on [Day] at [Time]. We will [Action] in the [Period].",
          targetReferenceText:
            "The team meeting is on Tuesday at three PM We will review the agenda in the morning",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "The meeting is on three PM.",
                correct_answer: false,
                explanation: "Use 'at' with clock times: 'The meeting is at three PM.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "We have a team meeting on Tuesday.",
                scrambled_words: ["Tuesday", "team", "meeting", "a", "have", "We", "on"],
                hint: "Start with 'We have'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "discussed",
              meaningLocal: "चर्चा की",
              exampleSentence: "We discussed the budget yesterday.",
            },
            {
              word: "presented",
              meaningLocal: "प्रस्तुत किया",
              exampleSentence: "I presented the sales update.",
            },
            {
              word: "decided",
              meaningLocal: "फ़ैसला किया",
              exampleSentence: "We decided to delay the launch.",
            },
            {
              word: "minutes",
              meaningLocal: "बैठक का विवरण",
              exampleSentence: "I wrote the meeting minutes.",
            },
          ],
          grammarPoint: "Past simple for meeting reports",
          grammarExplanation:
            "Use past simple verbs to report finished meetings: 'We discussed', 'I presented', 'They decided'. Do not mix with present tense when the meeting is clearly over.",
          exampleSentences: [
            "We discussed the project timeline yesterday.",
            "I presented the weekly sales update.",
          ],
          speakingPrompt: "We discussed [Topic] yesterday. I presented [Update].",
          targetReferenceText:
            "We discussed the project timeline yesterday I presented the weekly sales update",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "discussed", match: "चर्चा की" },
                  { word: "decided", match: "फ़ैसला किया" },
                ],
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "हमने कल बजट पर चर्चा की।",
                answer: "We discussed the budget yesterday.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "update",
              meaningLocal: "अपडेट / जानकारी",
              exampleSentence: "Do you have an update on the client?",
            },
            {
              word: "progress",
              meaningLocal: "प्रगति",
              exampleSentence: "What progress did you make this week?",
            },
            {
              word: "delay",
              meaningLocal: "देरी",
              exampleSentence: "Is there any delay on the report?",
            },
            {
              word: "confirm",
              meaningLocal: "पुष्टि करना",
              exampleSentence: "Can you confirm the meeting time?",
            },
          ],
          grammarPoint: "Question formation with auxiliaries",
          grammarExplanation:
            "Meeting questions need 'do/does/did' or 'have/has': 'Do you have an update?' not 'You have update?' Indian English often drops the auxiliary in quick office chat — include it in formal updates.",
          exampleSentences: [
            "Do you have an update on the project?",
            "Did you send the meeting minutes?",
          ],
          speakingPrompt: "Do you have an update on [Topic]? Did you [Past action]?",
          targetReferenceText:
            "Do you have an update on the project Did you send the meeting minutes",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a correct meeting question?",
                sentence: "You have update on the client?",
                correct_answer: false,
                explanation: "Add the auxiliary: 'Do you have an update on the client?'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ you send the agenda yesterday?",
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
              word: "share",
              meaningLocal: "साझा करना",
              exampleSentence: "I will share the report tomorrow.",
            },
            {
              word: "follow up",
              meaningLocal: "फ़ॉलो-अप करना",
              exampleSentence: "I will follow up after the meeting.",
            },
            {
              word: "circulate",
              meaningLocal: "वितरित करना",
              exampleSentence: "We will circulate the notes by email.",
            },
            {
              word: "next steps",
              meaningLocal: "अगले कदम",
              exampleSentence: "What are the next steps?",
            },
          ],
          grammarPoint: "Future simple for meeting commitments",
          grammarExplanation:
            "Use 'will' for promises and next steps after meetings: 'I will share the report', 'We will follow up'. 'I am going to' also works, but 'will' sounds natural for quick commitments.",
          exampleSentences: [
            "I will share the meeting notes tomorrow.",
            "We will follow up with the client next week.",
          ],
          speakingPrompt: "I will share [Document]. We will follow up [When].",
          targetReferenceText:
            "I will share the meeting notes tomorrow We will follow up with the client next week",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["will", "share", "follow", "discussed"],
                odd: "discussed",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I will share the report tomorrow.",
                scrambled_words: ["tomorrow", "report", "the", "share", "I", "will"],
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
              word: "summary",
              meaningLocal: "सारांश",
              exampleSentence: "Let me give a quick meeting summary.",
            },
            {
              word: "action item",
              meaningLocal: "कार्य बिंदु",
              exampleSentence: "My action item is to email the client.",
            },
            {
              word: "deadline",
              meaningLocal: "अंतिम तिथि",
              exampleSentence: "The deadline is Friday.",
            },
            {
              word: "recap",
              meaningLocal: "संक्षिप्त दोहराव",
              exampleSentence: "Can you recap the main points?",
            },
          ],
          grammarPoint: "Combining meeting language",
          grammarExplanation:
            "Boss lesson: report a past meeting, ask for an update, mention the schedule, and commit to a next step — the pattern team leads expect in stand-ups.",
          exampleSentences: [
            "We discussed the timeline yesterday and the next meeting is on Tuesday at three PM.",
            "Do you have an update on the report? I will share the notes tomorrow.",
          ],
          speakingPrompt:
            "Summarize a past meeting, confirm the next meeting time, ask for an update, and state your next step.",
          targetReferenceText:
            "We discussed the project timeline yesterday The team meeting is on Tuesday at three PM Do you have an update on the project I will share the meeting notes tomorrow",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आपके पास प्रोजेक्ट पर अपडेट है?",
                answer: "Do you have an update on the project?",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a meeting recap?",
                sentence: "We discuss timeline yesterday meeting is on three PM.",
                correct_answer: false,
                explanation: "Use past simple and 'at' with time: 'We discussed the timeline yesterday. The meeting is at three PM.'",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "phone-calls-client-chats",
      title: "Phone Calls & Client Chats",
      levelTier: "5-7",
      order: 3,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "client",
              meaningLocal: "ग्राहक / क्लाइंट",
              exampleSentence: "I have spoken to this client before.",
            },
            {
              word: "call back",
              meaningLocal: "वापस कॉल करना",
              exampleSentence: "I will call back in ten minutes.",
            },
            {
              word: "hold",
              meaningLocal: "होल्ड / प्रतीक्षा",
              exampleSentence: "Please hold while I check.",
            },
            {
              word: "line",
              meaningLocal: "लाइन / फ़ोन लाइन",
              exampleSentence: "The line is busy right now.",
            },
          ],
          grammarPoint: "Present perfect vs past simple",
          grammarExplanation:
            "Use present perfect for client history without a finished time: 'I have spoken to this client before.' Use past simple with a finished time: 'I spoke to her yesterday.' Indian English often says 'I have called him yesterday' — use past simple with 'yesterday'.",
          exampleSentences: [
            "I have spoken to this client many times.",
            "I spoke to the client yesterday afternoon.",
          ],
          speakingPrompt: "I have [Client experience]. I spoke to [Person] [Finished time].",
          targetReferenceText:
            "I have spoken to this client many times I spoke to the client yesterday afternoon",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I have called the client yesterday.",
                correct_answer: false,
                explanation: "With 'yesterday', use past simple: 'I called the client yesterday.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I have spoken to this client before.",
                scrambled_words: ["before", "client", "this", "spoken", "to", "I", "have"],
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
              word: "handling",
              meaningLocal: "संभालना (ongoing)",
              exampleSentence: "I have been handling this account.",
            },
            {
              word: "waiting",
              meaningLocal: "इंतज़ार करना",
              exampleSentence: "The client has been waiting for a reply.",
            },
            {
              word: "escalate",
              meaningLocal: "ऊपर भेजना / एस्केलेट",
              exampleSentence: "We may need to escalate this issue.",
            },
            {
              word: "resolve",
              meaningLocal: "हल करना",
              exampleSentence: "We are trying to resolve the complaint.",
            },
          ],
          grammarPoint: "Present perfect continuous",
          grammarExplanation:
            "Use present perfect continuous for ongoing client work: 'I have been handling this account since Monday.' Indian English often says 'I am handling this account since Monday' — use 'I have been handling this account since Monday'.",
          exampleSentences: [
            "I have been handling this client account for six months.",
            "The client has been waiting for a callback all morning.",
          ],
          speakingPrompt: "I have been [Verb+ing] for [Duration]. The client has been [Verb+ing] [Period].",
          targetReferenceText:
            "I have been handling this client account for six months The client has been waiting for a callback all morning",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am handling this account since last month.",
                correct_answer: false,
                explanation: "Use present perfect continuous: 'I have been handling this account since last month.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "escalate", match: "ऊपर भेजना / एस्केलेट" },
                  { word: "resolve", match: "हल करना" },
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
              exampleSentence: "Could you clarify your request?",
            },
            {
              word: "repeat",
              meaningLocal: "दोहराना",
              exampleSentence: "Could you repeat that, please?",
            },
            {
              word: "transfer",
              meaningLocal: "ट्रांसफ़र करना",
              exampleSentence: "May I transfer you to my manager?",
            },
            {
              word: "available",
              meaningLocal: "उपलब्ध",
              exampleSentence: "She is not available right now.",
            },
          ],
          grammarPoint: "Modals for polite phone requests",
          grammarExplanation:
            "On client calls, use polite modals: 'Could you...?', 'May I...?', 'Would you mind...?' They sound professional and keep the conversation calm.",
          exampleSentences: [
            "Could you repeat your company name, please?",
            "May I put you on hold for a moment?",
          ],
          speakingPrompt: "Could you [Request]? May I [Request]?",
          targetReferenceText:
            "Could you repeat your company name please May I put you on hold for a moment",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ I transfer you to my manager?",
                correct_word: "May",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आप अपना अनुरोध स्पष्ट कर सकते हैं?",
                answer: "Could you clarify your request?",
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
              exampleSentence: "If the line drops, I will call back.",
            },
            {
              word: "when",
              meaningLocal: "जब",
              exampleSentence: "When I get the details, I will email you.",
            },
            {
              word: "miss",
              meaningLocal: "चूक जाना",
              exampleSentence: "If I miss your call, I will reply by email.",
            },
            {
              word: "urgent",
              meaningLocal: "तत्काल / जरूरी",
              exampleSentence: "If it is urgent, please say so.",
            },
          ],
          grammarPoint: "First and zero conditionals on calls",
          grammarExplanation:
            "Zero conditional for general call rules: 'If the line drops, I call back.' First conditional for real outcomes: 'If I miss your call, I will email you.' Use present + will for professional promises.",
          exampleSentences: [
            "If the line drops, I will call you back.",
            "If it is urgent, I will escalate to my manager.",
          ],
          speakingPrompt: "If [Condition], I will [Result]. If it is urgent, I will [Action].",
          targetReferenceText:
            "If the line drops I will call you back If it is urgent I will escalate to my manager",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["if", "when", "will", "spoke"],
                odd: "spoke",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I miss your call, I will call back.",
                scrambled_words: ["back", "call", "will", "I", "call", "your", "miss", "If", "I"],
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
              word: "professional",
              meaningLocal: "पेशेवर",
              exampleSentence: "Stay professional on every client call.",
            },
            {
              word: "patience",
              meaningLocal: "धैर्य",
              exampleSentence: "Patience helps on difficult calls.",
            },
            {
              word: "tone",
              meaningLocal: "स्वर / टोन",
              exampleSentence: "Keep a calm tone with clients.",
            },
            {
              word: "follow-through",
              meaningLocal: "वचन पूरा करना",
              exampleSentence: "Good follow-through builds trust.",
            },
          ],
          grammarPoint: "Combining phone and client chat language",
          grammarExplanation:
            "Boss lesson: handle a client call by combining experience (present perfect), ongoing work (present perfect continuous), polite requests (modals), and a conditional promise.",
          exampleSentences: [
            "I have spoken to this client before and I have been handling the account for six months.",
            "Could you clarify the issue? If I miss your call, I will call back today.",
          ],
          speakingPrompt:
            "Handle a client call: past contact, ongoing account work, a polite request, and a conditional callback promise.",
          targetReferenceText:
            "I have spoken to this client many times I have been handling this client account for six months Could you repeat your company name please If the line drops I will call you back",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a strong client call response?",
                sentence: "I am handling this account since last month and I have called him yesterday.",
                correct_answer: false,
                explanation:
                  "Use 'I have been handling this account since last month' and past simple with 'yesterday'.",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "clarify", match: "स्पष्ट करना" },
                  { word: "patience", match: "धैर्य" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      slug: "email-formal-register",
      title: "Email & Formal Register",
      levelTier: "8-10",
      order: 4,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "regarding",
              meaningLocal: "के संबंध में",
              exampleSentence: "I am writing regarding the invoice.",
            },
            {
              word: "attached",
              meaningLocal: "संलग्न",
              exampleSentence: "Please find the file attached.",
            },
            {
              word: "formal",
              meaningLocal: "औपचारिक",
              exampleSentence: "Use a formal tone with senior managers.",
            },
            {
              word: "inquiry",
              meaningLocal: "पूछताछ",
              exampleSentence: "Thank you for your inquiry.",
            },
          ],
          grammarPoint: "Second conditionals in formal email",
          grammarExplanation:
            "Use second conditional for polite, hypothetical email questions: 'If I were copied on client emails, what would be expected of me?' Indian English often says 'If I was you' — in formal writing use 'If I were'.",
          exampleSentences: [
            "If I were writing to a senior manager, I would use a formal greeting.",
            "If I were copied on urgent emails, what would my response time be?",
          ],
          speakingPrompt: "If I were [Hypothetical situation], I would [Action]. If I were [Situation], what would [Outcome]?",
          targetReferenceText:
            "If I were writing to a senior manager I would use a formal greeting If I were copied on urgent emails what would my response time be",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was writing to a client, I would be informal.",
                correct_answer: false,
                explanation: "Use 'If I were writing to a client' in formal English.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I were copied on urgent emails, what would my response time be?",
                scrambled_words: ["be", "time", "response", "my", "would", "what", "emails", "urgent", "on", "copied", "were", "I", "If"],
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
              word: "sent",
              meaningLocal: "भेजा",
              exampleSentence: "I had sent the report before the meeting.",
            },
            {
              word: "received",
              meaningLocal: "प्राप्त किया",
              exampleSentence: "We had received your email before noon.",
            },
            {
              word: "approved",
              meaningLocal: "अनुमोदित",
              exampleSentence: "The manager had approved the draft.",
            },
            {
              word: "draft",
              meaningLocal: "मसौदा",
              exampleSentence: "I had finished the draft before I sent it.",
            },
          ],
          grammarPoint: "Past perfect in formal email",
          grammarExplanation:
            "Past perfect shows which past action happened first: 'I had sent the report before the meeting.' Use it when explaining email sequence to managers or clients.",
          exampleSentences: [
            "I had sent the draft before the client replied.",
            "We had received your email before we issued the invoice.",
          ],
          speakingPrompt: "I had [Earlier action] before I [Later action].",
          targetReferenceText:
            "I had sent the draft before the client replied We had received your email before we issued the invoice",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "I ___ sent the report before the meeting started.",
                correct_word: "had",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मैंने मीटिंग से पहले रिपोर्ट भेज दी थी।",
                answer: "I had sent the report before the meeting.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "processed",
              meaningLocal: "प्रोसेस किया",
              exampleSentence: "Your request will be processed today.",
            },
            {
              word: "forwarded",
              meaningLocal: "आगे भेजा",
              exampleSentence: "The email was forwarded to accounts.",
            },
            {
              word: "acknowledged",
              meaningLocal: "स्वीकार किया",
              exampleSentence: "Your complaint was acknowledged yesterday.",
            },
            {
              word: "reviewed",
              meaningLocal: "समीक्षा की",
              exampleSentence: "The proposal will be reviewed this week.",
            },
          ],
          grammarPoint: "Passive voice in formal email",
          grammarExplanation:
            "Passive voice focuses on the action, not the actor — standard in formal email: 'Your request will be processed' instead of 'We will process your request.' Sounds professional with clients and senior staff.",
          exampleSentences: [
            "Your request will be processed within two business days.",
            "The proposal was reviewed by the finance team.",
          ],
          speakingPrompt: "Your [Item] will be [Past participle]. The [Item] was [Past participle] by [Team].",
          targetReferenceText:
            "Your request will be processed within two business days The proposal was reviewed by the finance team",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["processed", "forwarded", "reviewed", "process"],
                odd: "process",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "acknowledged", match: "स्वीकार किया" },
                  { word: "forwarded", match: "आगे भेजा" },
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
              exampleSentence: "You mentioned the delivery delay.",
            },
            {
              word: "explained",
              meaningLocal: "समझाया",
              exampleSentence: "You explained the payment terms clearly.",
            },
            {
              word: "requested",
              meaningLocal: "अनुरोध किया",
              exampleSentence: "You requested an updated invoice.",
            },
            {
              word: "confirmed",
              meaningLocal: "पुष्टि की",
              exampleSentence: "You confirmed the meeting by email.",
            },
          ],
          grammarPoint: "Reported speech in email replies",
          grammarExplanation:
            "Reported speech repeats what someone wrote or said: 'You mentioned that the delivery was delayed.' Shift tenses back when reporting past messages — shows careful reading in professional replies.",
          exampleSentences: [
            "You mentioned that the invoice was incorrect.",
            "You requested that we send an updated copy.",
          ],
          speakingPrompt: "You mentioned that [Clause]. You requested that [Clause].",
          targetReferenceText:
            "You mentioned that the invoice was incorrect You requested that we send an updated copy",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct reported speech in email?",
                sentence: "You mentioned the invoice was incorrect.",
                correct_answer: true,
                explanation: "This correctly reports what the sender wrote.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "You requested that we send an updated copy.",
                scrambled_words: ["copy", "updated", "an", "send", "we", "that", "requested", "You"],
                hint: "Start with 'You requested'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "etiquette",
              meaningLocal: "शिष्टाचार / एटिकेट",
              exampleSentence: "Good email etiquette matters at work.",
            },
            {
              word: "concise",
              meaningLocal: "संक्षिप्त",
              exampleSentence: "Keep client emails concise and clear.",
            },
            {
              word: "courtesy",
              meaningLocal: "विनम्रता",
              exampleSentence: "A courtesy reply builds trust.",
            },
            {
              word: "signature",
              meaningLocal: "हस्ताक्षर / ईमेल सिग्नेचर",
              exampleSentence: "Always include a professional signature.",
            },
          ],
          grammarPoint: "Combining formal email questions (advanced register)",
          grammarExplanation:
            "Boss lesson: close a formal workplace email thread with two professional questions — a hypothetical about expectations and a passive question about process.",
          exampleSentences: [
            "If I were writing to your international clients, what tone would you expect?",
            "How are urgent email requests prioritised in your department?",
          ],
          speakingPrompt:
            "Close with two questions: a hypothetical about writing to clients, and how urgent emails are prioritised.",
          targetReferenceText:
            "If I were writing to your international clients what tone would you expect How are urgent email requests prioritised in your department",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "आपातकालीन ईमेल अनुरोधों को कैसे प्राथमिकता दी जाती है?",
                answer: "How are urgent email requests prioritised?",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was writing to clients what tone you expect how urgent emails are prioritised.",
                correct_answer: false,
                explanation:
                  "Use 'If I were writing to clients, what tone would you expect? How are urgent emails prioritised?'",
              },
            },
          ],
        },
      ],
    },
  ],
};
