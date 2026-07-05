import type { FullCourseLoad } from "./types";

export const course2: FullCourseLoad = {
  course: {
    slug: "everyday-essentials-small-talk",
    title: "Everyday Essentials & Small Talk",
    description: "Build confidence in daily greetings, small talk, and social English.",
    order: 2,
    unlockLevel: 1,
  },
  topics: [
    {
      slug: "greetings-pleasantries",
      title: "Greetings & Pleasantries",
      levelTier: "1-2",
      order: 1,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "hello",
              meaningLocal: "नमस्ते / हैलो",
              exampleSentence: "Hello, how are you?",
            },
            {
              word: "fine",
              meaningLocal: "ठीक / अच्छा",
              exampleSentence: "I am fine, thank you.",
            },
            {
              word: "thank you",
              meaningLocal: "धन्यवाद",
              exampleSentence: "Thank you for your help.",
            },
            {
              word: "nice",
              meaningLocal: "अच्छा / प्यारा",
              exampleSentence: "Nice to meet you.",
            },
          ],
          grammarPoint: "Verb 'to be'",
          grammarExplanation:
            "Use 'I am', 'you are', 'he/she is' for greetings and introductions. Example: 'I am Priya.' 'How are you?' 'I am fine.' Always include the verb 'to be' — do not drop it.",
          exampleSentences: [
            "Hello, I am Priya.",
            "I am fine, thank you. Nice to meet you.",
          ],
          speakingPrompt: "Hello, I am [Name]. I am fine, thank you. Nice to meet you.",
          targetReferenceText:
            "Hello I am Priya I am fine thank you Nice to meet you",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I fine, thank you.",
                correct_answer: false,
                explanation: "Use 'to be': 'I am fine, thank you.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "Nice to meet you.",
                scrambled_words: ["you", "meet", "Nice", "to"],
                hint: "Start with 'Nice'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "morning",
              meaningLocal: "सुबह",
              exampleSentence: "Good morning!",
            },
            {
              word: "afternoon",
              meaningLocal: "दोपहर",
              exampleSentence: "Good afternoon, sir.",
            },
            {
              word: "evening",
              meaningLocal: "शाम",
              exampleSentence: "Good evening, everyone.",
            },
            {
              word: "day",
              meaningLocal: "दिन",
              exampleSentence: "Have a nice day!",
            },
          ],
          grammarPoint: "Articles a/an/the",
          grammarExplanation:
            "Use 'a' before consonant sounds ('a student'), 'an' before vowel sounds ('an engineer'), and 'the' for something specific ('the morning'). Indian English often drops articles: 'I am student' — say 'I am a student'.",
          exampleSentences: [
            "Good morning! I am a student.",
            "Have a nice day!",
          ],
          speakingPrompt: "Good [Time of day]! I am a [Role]. Have a nice day!",
          targetReferenceText:
            "Good morning I am a student Have a nice day",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am student from Delhi.",
                correct_answer: false,
                explanation: "Add the article: 'I am a student from Delhi.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "She is ___ engineer.",
                correct_word: "an",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "meet",
              meaningLocal: "मिलना",
              exampleSentence: "Nice to meet you.",
            },
            {
              word: "talk",
              meaningLocal: "बात करना",
              exampleSentence: "I talk to my neighbours every day.",
            },
            {
              word: "enjoy",
              meaningLocal: "आनंद लेना",
              exampleSentence: "I enjoy small talk at the market.",
            },
            {
              word: "visit",
              meaningLocal: "मिलने जाना",
              exampleSentence: "I visit my aunt on Sundays.",
            },
          ],
          grammarPoint: "Present Simple vs Present Continuous",
          grammarExplanation:
            "Use present simple for habits and facts: 'I talk to my neighbours.' Use present continuous for actions happening now: 'I am talking to my friend.' Indian English often says 'I am having a brother' or 'I am knowing him' — use 'I have a brother' and 'I know him' for states and possession.",
          exampleSentences: [
            "I talk to my neighbours every morning.",
            "I am talking to my friend right now.",
          ],
          speakingPrompt: "I [Habit verb] every day. I am [Verb+ing] right now.",
          targetReferenceText:
            "I talk to my neighbours every morning I am talking to my friend right now",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am having two brothers.",
                correct_answer: false,
                explanation: "Use 'I have two brothers' for possession, not 'I am having'.",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "meet", match: "मिलना" },
                  { word: "enjoy", match: "आनंद लेना" },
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
              exampleSentence: "He is my neighbour.",
            },
            {
              word: "she",
              meaningLocal: "वह (महिला)",
              exampleSentence: "She is very friendly.",
            },
            {
              word: "they",
              meaningLocal: "वे",
              exampleSentence: "They live next door.",
            },
            {
              word: "we",
              meaningLocal: "हम",
              exampleSentence: "We often chat in the evening.",
            },
          ],
          grammarPoint: "Basic pronouns",
          grammarExplanation:
            "Use 'he' for males, 'she' for females, 'they' for groups, and 'we' for yourself and others. Match the pronoun to the person you are talking about: 'He is my friend' not 'She is my friend' when referring to a man.",
          exampleSentences: [
            "He is my neighbour and she is his wife.",
            "We often chat with them in the evening.",
          ],
          speakingPrompt: "He is [Description]. She is [Description]. We often chat with them.",
          targetReferenceText:
            "He is my neighbour and she is his wife We often chat with them in the evening",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["he", "she", "they", "am"],
                odd: "am",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "वह बहुत दोस्ताना है।",
                answer: "She is very friendly.",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "1-2",
          vocabulary: [
            {
              word: "pleased",
              meaningLocal: "खुश / प्रसन्न",
              exampleSentence: "Pleased to meet you.",
            },
            {
              word: "welcome",
              meaningLocal: "स्वागत",
              exampleSentence: "You are welcome here.",
            },
            {
              word: "polite",
              meaningLocal: "विनम्र",
              exampleSentence: "It is polite to say thank you.",
            },
            {
              word: "greet",
              meaningLocal: "अभिवादन करना",
              exampleSentence: "I greet my neighbours every morning.",
            },
          ],
          grammarPoint: "Combining greetings and pleasantries",
          grammarExplanation:
            "Boss lesson: combine a time greeting, self-introduction with 'to be', articles, pronouns, and a polite closing into one natural small-talk exchange.",
          exampleSentences: [
            "Good morning! I am Priya, a student from Mumbai.",
            "He is my friend. Nice to meet you — have a nice day!",
          ],
          speakingPrompt:
            "Greet someone: time of day, name, role, ask how they are, introduce a friend with pronouns, and say goodbye politely.",
          targetReferenceText:
            "Good morning I am Priya I am a student from Mumbai How are you today I am fine thank you He is my friend and she is very nice Nice to meet you have a nice day",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "आपसे मिलकर अच्छा लगा।",
                answer: "Nice to meet you.",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a correct greeting exchange?",
                sentence: "Good morning I am student How are you I am having fine.",
                correct_answer: false,
                explanation:
                  "Use 'I am a student' and 'I am fine' — not 'I am having fine'.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "family-hobbies-weekend-plans",
      title: "Family, Hobbies & Weekend Plans",
      levelTier: "3-4",
      order: 2,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "family",
              meaningLocal: "परिवार",
              exampleSentence: "My family lives in Pune.",
            },
            {
              word: "hobby",
              meaningLocal: "शौक",
              exampleSentence: "Reading is my favourite hobby.",
            },
            {
              word: "weekend",
              meaningLocal: "सप्ताहांत",
              exampleSentence: "What are your plans for the weekend?",
            },
            {
              word: "cousin",
              meaningLocal: "चचेरा / ममेरा भाई-बहन",
              exampleSentence: "My cousin visits us every month.",
            },
          ],
          grammarPoint: "Prepositions of time (in/on/at)",
          grammarExplanation:
            "Use 'at' with clock times ('at five PM'), 'on' with days ('on Saturday'), and 'in' with months ('in March'). Indian English often says 'on five PM' — the correct form is 'at five PM'.",
          exampleSentences: [
            "We have lunch at one PM on Sundays.",
            "My cousin visits us in March every year.",
          ],
          speakingPrompt: "We [Activity] at [Time] on [Day]. My family [Activity] in [Month].",
          targetReferenceText:
            "We have lunch at one PM on Sundays My cousin visits us in March every year",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "We meet on five PM every evening.",
                correct_answer: false,
                explanation: "Use 'at' with clock times: 'We meet at five PM every evening.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "What are your plans for the weekend?",
                scrambled_words: ["weekend", "plans", "your", "the", "for", "are", "What"],
                hint: "Start with 'What'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "played",
              meaningLocal: "खेला (past)",
              exampleSentence: "We played cricket last weekend.",
            },
            {
              word: "visited",
              meaningLocal: "मिलने गए (past)",
              exampleSentence: "I visited my grandparents yesterday.",
            },
            {
              word: "watched",
              meaningLocal: "देखा (past)",
              exampleSentence: "We watched a movie on Friday.",
            },
            {
              word: "cooked",
              meaningLocal: "खाना बनाया (past)",
              exampleSentence: "My mother cooked biryani last night.",
            },
          ],
          grammarPoint: "Past Simple",
          grammarExplanation:
            "Use past simple verbs to talk about finished weekend activities: 'We played', 'I visited', 'We watched'. Do not mix with present tense when the time is clearly in the past.",
          exampleSentences: [
            "We played cricket in the park last Saturday.",
            "I visited my grandparents and we cooked together.",
          ],
          speakingPrompt: "Last weekend I [Past verb]. We [Past verb] and [Past verb].",
          targetReferenceText:
            "We played cricket in the park last Saturday I visited my grandparents and we cooked together",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "visited", match: "मिलने गए (past)" },
                  { word: "watched", match: "देखा (past)" },
                ],
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "हमने पिछले सप्ताहांत क्रिकेट खेला।",
                answer: "We played cricket last weekend.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "brother",
              meaningLocal: "भाई",
              exampleSentence: "Do you have any brothers?",
            },
            {
              word: "sister",
              meaningLocal: "बहन",
              exampleSentence: "My sister loves painting.",
            },
            {
              word: "often",
              meaningLocal: "अक्सर",
              exampleSentence: "How often do you go hiking?",
            },
            {
              word: "together",
              meaningLocal: "साथ में",
              exampleSentence: "We cook together on weekends.",
            },
          ],
          grammarPoint: "Question formation with auxiliaries",
          grammarExplanation:
            "Questions need 'do/does/did' or 'have/has': 'Do you have any hobbies?' not 'You have any hobbies?' Indian English often drops the auxiliary in casual speech — always include it in polite small talk.",
          exampleSentences: [
            "Do you have any brothers or sisters?",
            "What did you do last weekend?",
          ],
          speakingPrompt: "Do you have any [Family member]? What did you [Past action] last weekend?",
          targetReferenceText:
            "Do you have any brothers or sisters What did you do last weekend",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a correct question?",
                sentence: "You have any hobbies?",
                correct_answer: false,
                explanation: "Add the auxiliary: 'Do you have any hobbies?'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "What ___ you do last weekend?",
                correct_word: "did",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "plan",
              meaningLocal: "योजना",
              exampleSentence: "I plan to visit Goa next month.",
            },
            {
              word: "trip",
              meaningLocal: "यात्रा",
              exampleSentence: "We will take a family trip soon.",
            },
            {
              word: "join",
              meaningLocal: "शामिल होना",
              exampleSentence: "Will you join us for dinner?",
            },
            {
              word: "celebrate",
              meaningLocal: "जश्न मनाना",
              exampleSentence: "We will celebrate my birthday this weekend.",
            },
          ],
          grammarPoint: "Future Simple",
          grammarExplanation:
            "Use 'will' for future plans and offers: 'I will visit', 'We will celebrate'. 'I am going to' also works for planned events, but 'will' sounds natural for spontaneous weekend invitations.",
          exampleSentences: [
            "I will visit my cousin next Saturday.",
            "We will celebrate Diwali together this year.",
          ],
          speakingPrompt: "I will [Future action] next [Day]. We will [Future action] together.",
          targetReferenceText:
            "I will visit my cousin next Saturday We will celebrate Diwali together this year",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["will", "plan", "visit", "visited"],
                odd: "visited",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "Will you join us for dinner?",
                scrambled_words: ["dinner", "join", "Will", "us", "for", "you"],
                hint: "Start with 'Will'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "3-4",
          vocabulary: [
            {
              word: "close",
              meaningLocal: "करीबी",
              exampleSentence: "I am close to my family.",
            },
            {
              word: "outdoors",
              meaningLocal: "बाहर / खुले में",
              exampleSentence: "I love spending time outdoors.",
            },
            {
              word: "relax",
              meaningLocal: "आराम करना",
              exampleSentence: "I relax with my family on Sundays.",
            },
            {
              word: "catch up",
              meaningLocal: "बातचीत करना / अपडेट लेना",
              exampleSentence: "I catch up with friends every weekend.",
            },
          ],
          grammarPoint: "Combining family, hobbies, and weekend plans",
          grammarExplanation:
            "Boss lesson: combine past weekend activities, a question about family, a time preposition, and a future plan into one fluent small-talk answer.",
          exampleSentences: [
            "Last Saturday we played cricket and I visited my cousin.",
            "Do you have any hobbies? I will join a cooking class next month.",
          ],
          speakingPrompt:
            "Talk about last weekend, ask about family or hobbies, use a time preposition, and share a future plan.",
          targetReferenceText:
            "Last Saturday we played cricket at four PM I visited my cousin Do you have any brothers or sisters My hobby is reading I will visit Goa next month",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मेरा शौक पढ़ना है।",
                answer: "My hobby is reading.",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a strong weekend small-talk answer?",
                sentence: "Last Saturday we played cricket on four PM You have any hobbies I will visiting Goa.",
                correct_answer: false,
                explanation:
                  "Use 'at four PM', 'Do you have any hobbies?', and 'I will visit Goa'.",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "making-plans-invitations",
      title: "Making Plans & Invitations",
      levelTier: "5-7",
      order: 3,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "invite",
              meaningLocal: "आमंत्रित करना",
              exampleSentence: "Would you like to come to my party?",
            },
            {
              word: "available",
              meaningLocal: "उपलब्ध / फ़्री",
              exampleSentence: "Are you available on Friday evening?",
            },
            {
              word: "confirm",
              meaningLocal: "पुष्टि करना",
              exampleSentence: "Can you confirm by tomorrow?",
            },
            {
              word: "maybe",
              meaningLocal: "शायद",
              exampleSentence: "Maybe we can meet for coffee.",
            },
          ],
          grammarPoint: "Present Perfect vs Past Simple",
          grammarExplanation:
            "Use present perfect for life experience without a finished time: 'I have been to that café.' Use past simple with a finished time: 'I went there last week.' Indian English often says 'I have gone there yesterday' — use past simple with 'yesterday'.",
          exampleSentences: [
            "I have been to that restaurant before.",
            "We met for coffee last Tuesday.",
          ],
          speakingPrompt: "I have [Life experience]. We [Past action] last [Day].",
          targetReferenceText:
            "I have been to that restaurant before We met for coffee last Tuesday",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I have met her yesterday.",
                correct_answer: false,
                explanation: "With 'yesterday', use past simple: 'I met her yesterday.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "Are you available on Friday evening?",
                scrambled_words: ["evening", "available", "Friday", "Are", "on", "you"],
                hint: "Start with 'Are you'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "waiting",
              meaningLocal: "इंतज़ार कर रहा",
              exampleSentence: "I have been waiting for your reply.",
            },
            {
              word: "planning",
              meaningLocal: "योजना बना रहा",
              exampleSentence: "We have been planning a trip for months.",
            },
            {
              word: "deciding",
              meaningLocal: "फ़ैसला कर रहा",
              exampleSentence: "I have been deciding where to eat.",
            },
            {
              word: "thinking",
              meaningLocal: "सोच रहा",
              exampleSentence: "I have been thinking about your invitation.",
            },
          ],
          grammarPoint: "Present Perfect Continuous",
          grammarExplanation:
            "Use present perfect continuous for actions that started in the past and continue now: 'I have been waiting since morning.' Indian English often says 'I am waiting since morning' — use 'I have been waiting since morning'.",
          exampleSentences: [
            "I have been planning this party for two weeks.",
            "We have been thinking about where to meet.",
          ],
          speakingPrompt:
            "I have been [Verb+ing] for [Duration]. We have been [Verb+ing] about [Topic].",
          targetReferenceText:
            "I have been planning this party for two weeks We have been thinking about where to meet",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am waiting for you since ten AM.",
                correct_answer: false,
                explanation:
                  "Use present perfect continuous: 'I have been waiting for you since ten AM.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "planning", match: "योजना बना रहा" },
                  { word: "waiting", match: "इंतज़ार कर रहा" },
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
              word: "could",
              meaningLocal: "क्या ... सकते (विनम्र)",
              exampleSentence: "Could we meet at six PM?",
            },
            {
              word: "would",
              meaningLocal: "क्या ... चाहेंगे (विनम्र)",
              exampleSentence: "Would you like to join us?",
            },
            {
              word: "mind",
              meaningLocal: "आपत्ति",
              exampleSentence: "Would you mind if we rescheduled?",
            },
            {
              word: "prefer",
              meaningLocal: "पसंद करना",
              exampleSentence: "I prefer meeting in the evening.",
            },
          ],
          grammarPoint: "Modals for polite requests",
          grammarExplanation:
            "When making plans, use polite modals: 'Could we meet...?', 'Would you like...?', 'Would you mind...?' They sound friendly and respectful — much better than direct commands in social English.",
          exampleSentences: [
            "Could we meet at the café on Saturday?",
            "Would you mind if we changed the time?",
          ],
          speakingPrompt: "Could we [Plan]? Would you like to [Invitation]?",
          targetReferenceText:
            "Could we meet at the café on Saturday Would you mind if we changed the time",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ you like to join us for lunch?",
                correct_word: "Would",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या हम शनिवार को मिल सकते हैं?",
                answer: "Could we meet on Saturday?",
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
              exampleSentence: "If it rains, we will stay indoors.",
            },
            {
              word: "when",
              meaningLocal: "जब",
              exampleSentence: "When you arrive, call me.",
            },
            {
              word: "free",
              meaningLocal: "फ़्री / खाली",
              exampleSentence: "If you are free, let us go for a walk.",
            },
            {
              word: "rain",
              meaningLocal: "बारिश",
              exampleSentence: "If it rains, we can watch a movie instead.",
            },
          ],
          grammarPoint: "First/Zero Conditionals",
          grammarExplanation:
            "Zero conditional for general truths: 'If you confirm early, I plan better.' First conditional for real future plans: 'If you are free on Saturday, we will go hiking.' Use present + will for invitations that depend on a condition.",
          exampleSentences: [
            "If you confirm today, I can book the table.",
            "If you are free on Saturday, we will go for a picnic.",
          ],
          speakingPrompt: "If you [Condition], I will [Result]. If you are free, we will [Plan].",
          targetReferenceText:
            "If you confirm today I can book the table If you are free on Saturday we will go for a picnic",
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
                correct_sentence: "If it rains, we will stay indoors.",
                scrambled_words: ["indoors", "will", "it", "If", "stay", "rains", "we"],
                hint: "Start with 'If it'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "reschedule",
              meaningLocal: "समय बदलना",
              exampleSentence: "Can we reschedule to next week?",
            },
            {
              word: "flexible",
              meaningLocal: "लचीला",
              exampleSentence: "I am flexible about the meeting time.",
            },
            {
              word: "looking forward",
              meaningLocal: "इंतज़ार कर रहा",
              exampleSentence: "I am looking forward to seeing you.",
            },
            {
              word: "count on",
              meaningLocal: "भरोसा करना",
              exampleSentence: "You can count on me to be there.",
            },
          ],
          grammarPoint: "Combining plans and invitations",
          grammarExplanation:
            "Boss lesson: make a polite invitation by combining present perfect experience, ongoing planning (present perfect continuous), a modal request, and a conditional plan.",
          exampleSentences: [
            "I have been planning a dinner and I have been to that restaurant before.",
            "Could we meet on Saturday? If you are free, we will celebrate together.",
          ],
          speakingPrompt:
            "Invite someone: mention prior experience, ongoing planning, a polite modal request, and a conditional plan.",
          targetReferenceText:
            "I have been to that restaurant before I have been planning a dinner party Could we meet on Saturday evening Would you like to join us If you are free we will celebrate together",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a polite invitation?",
                sentence: "I am waiting since morning Meet me on six PM You free Saturday.",
                correct_answer: false,
                explanation:
                  "Use 'I have been waiting since morning', 'Meet me at six PM', and 'Are you free on Saturday?'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "flexible", match: "लचीला" },
                  { word: "reschedule", match: "समय बदलना" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      slug: "talking-about-news-media",
      title: "Talking About News & Media",
      levelTier: "8-10",
      order: 4,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "headline",
              meaningLocal: "मुख्य समाचार शीर्षक",
              exampleSentence: "Did you see today's headline?",
            },
            {
              word: "article",
              meaningLocal: "लेख / आर्टिकल",
              exampleSentence: "I read an interesting article online.",
            },
            {
              word: "podcast",
              meaningLocal: "पॉडकास्ट",
              exampleSentence: "She hosts a news podcast.",
            },
            {
              word: "trending",
              meaningLocal: "चर्चा में / ट्रेंडिंग",
              exampleSentence: "That story is trending on social media.",
            },
          ],
          grammarPoint: "Second Conditionals",
          grammarExplanation:
            "Use second conditional for hypothetical discussions: 'If I were you, I would read more sources.' Indian English often says 'If I was you' — in formal English use 'If I were you'.",
          exampleSentences: [
            "If I were you, I would check more than one news source.",
            "If that story were true, everyone would be talking about it.",
          ],
          speakingPrompt: "If I were you, I would [Advice]. If that [Noun] were true, [Result].",
          targetReferenceText:
            "If I were you I would check more than one news source If that story were true everyone would be talking about it",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was you, I would ignore that headline.",
                correct_answer: false,
                explanation: "Use 'If I were you' in formal English.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I were you, I would read more sources.",
                scrambled_words: ["sources", "I", "you", "more", "were", "read", "If", "would", "I"],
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
              word: "reported",
              meaningLocal: "रिपोर्ट किया (past perfect)",
              exampleSentence: "The channel had reported the story before noon.",
            },
            {
              word: "published",
              meaningLocal: "प्रकाशित किया",
              exampleSentence: "The article had been published earlier that week.",
            },
            {
              word: "announced",
              meaningLocal: "घोषणा की",
              exampleSentence: "The minister had announced the news by then.",
            },
            {
              word: "spread",
              meaningLocal: "फैल गया",
              exampleSentence: "The rumour had spread before fact-checkers responded.",
            },
          ],
          grammarPoint: "Past Perfect",
          grammarExplanation:
            "Use past perfect for an action that happened before another past action: 'The story had spread before the channel reported it.' It shows which event came first when discussing news timelines.",
          exampleSentences: [
            "The article had been published before I saw the headline.",
            "The rumour had spread across social media by Monday morning.",
          ],
          speakingPrompt:
            "The [Noun] had [Past participle] before [Second past event].",
          targetReferenceText:
            "The article had been published before I saw the headline The rumour had spread across social media by Monday morning",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "published", match: "प्रकाशित किया" },
                  { word: "spread", match: "फैल गया" },
                ],
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "खबर दोपहर से पहले फैल चुकी थी।",
                answer: "The news had spread before noon.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "broadcast",
              meaningLocal: "प्रसारित / प्रसारण",
              exampleSentence: "The interview was broadcast live last night.",
            },
            {
              word: "covered",
              meaningLocal: "कवर किया / रिपोर्ट की",
              exampleSentence: "The event was covered by three channels.",
            },
            {
              word: "shared",
              meaningLocal: "साझा किया",
              exampleSentence: "The video was shared millions of times.",
            },
            {
              word: "verified",
              meaningLocal: "सत्यापित",
              exampleSentence: "The claim was verified by fact-checkers.",
            },
          ],
          grammarPoint: "Passive voice",
          grammarExplanation:
            "Use passive voice when the action matters more than who did it — common in news: 'The story was reported', 'The video was shared'. Focus falls on the event, not the reporter.",
          exampleSentences: [
            "The press conference was covered by every major channel.",
            "That video was shared widely before it was verified.",
          ],
          speakingPrompt: "The [Event] was [Past participle] by [Agent]. That [Noun] was [Past participle].",
          targetReferenceText:
            "The press conference was covered by every major channel That video was shared widely before it was verified",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct passive voice?",
                sentence: "The news reported by the channel yesterday.",
                correct_answer: false,
                explanation: "Use 'was reported': 'The news was reported by the channel yesterday.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "The interview ___ broadcast live last night.",
                correct_word: "was",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "said",
              meaningLocal: "कहा (reported)",
              exampleSentence: "She said the economy was improving.",
            },
            {
              word: "claimed",
              meaningLocal: "दावा किया",
              exampleSentence: "He claimed that prices would fall.",
            },
            {
              word: "denied",
              meaningLocal: "इनकार किया",
              exampleSentence: "The company denied the rumours.",
            },
            {
              word: "according to",
              meaningLocal: "के अनुसार",
              exampleSentence: "According to the report, sales rose last quarter.",
            },
          ],
          grammarPoint: "Reported speech",
          grammarExplanation:
            "When repeating what someone said in news talk, shift tenses back: 'She said the economy was improving' (not 'is improving'). Use 'said', 'claimed', 'denied', and 'according to' to report sources naturally.",
          exampleSentences: [
            "The anchor said that the election results were close.",
            "According to the article, the minister denied the allegations.",
          ],
          speakingPrompt: "She said that [Reported clause]. According to [Source], [Reported fact].",
          targetReferenceText:
            "The anchor said that the election results were close According to the article the minister denied the allegations",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["said", "claimed", "denied", "says"],
                odd: "says",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "According to the report, sales rose last quarter.",
                scrambled_words: ["quarter", "According", "sales", "the", "last", "rose", "report", "to"],
                hint: "Start with 'According'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "source",
              meaningLocal: "स्रोत",
              exampleSentence: "Can you share your source for that claim?",
            },
            {
              word: "bias",
              meaningLocal: "पक्षपात",
              exampleSentence: "Some channels show clear political bias.",
            },
            {
              word: "fact-check",
              meaningLocal: "तथ्य जाँच",
              exampleSentence: "Always fact-check before you share news.",
            },
            {
              word: "perspective",
              meaningLocal: "दृष्टिकोण",
              exampleSentence: "It helps to hear different perspectives.",
            },
          ],
          grammarPoint: "Combining news discussion (advanced register)",
          grammarExplanation:
            "Boss lesson: discuss news with two professional questions — a hypothetical about media habits and a passive question about how information is verified.",
          exampleSentences: [
            "If you were covering this story, what angle would you choose?",
            "How is misinformation usually detected on social media?",
          ],
          speakingPrompt:
            "Discuss news with two questions: a hypothetical about covering a story, and how misinformation is detected.",
          targetReferenceText:
            "If you were covering this story what angle would you choose How is misinformation usually detected on social media",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आप अपने स्रोत बता सकते हैं?",
                answer: "Can you share your source?",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a news discussion boss lesson?",
                sentence: "If I was you I would share that headline without checking.",
                correct_answer: false,
                explanation: "Use 'If I were you' and always fact-check before sharing.",
              },
            },
          ],
        },
      ],
    },
  ],
};
