import type { FullCourseLoad } from "./types";

export const course5: FullCourseLoad = {
  course: {
    slug: "expressing-ideas-opinions",
    title: "Expressing Ideas & Opinions",
    description: "Express preferences, give advice, explain problems, and tell stories with confidence.",
    order: 5,
    unlockLevel: 5,
  },
  topics: [
    {
      slug: "likes-dislikes-preferences",
      title: "Likes, Dislikes & Preferences",
      levelTier: "5-7",
      order: 1,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "prefer",
              meaningLocal: "पसंद करना (एक को दूसरे पर)",
              exampleSentence: "I prefer tea to coffee in the morning.",
            },
            {
              word: "dislike",
              meaningLocal: "नापसंद करना",
              exampleSentence: "I dislike loud music while studying.",
            },
            {
              word: "enjoy",
              meaningLocal: "आनंद लेना / पसंद करना",
              exampleSentence: "I enjoy cooking with my family.",
            },
            {
              word: "favourite",
              meaningLocal: "पसंदीदा",
              exampleSentence: "Biryani is my favourite dish.",
            },
          ],
          grammarPoint: "Present Perfect vs Past Simple",
          grammarExplanation:
            "Use present perfect for life experience without a finished time: 'I have tried that restaurant.' Use past simple with a finished time: 'I tried it last Sunday.' [HIGH-VALUE] Indian English often says 'I have tried it last Sunday' — with 'last Sunday', use past simple: 'I tried it last Sunday.'",
          exampleSentences: [
            "I have tried South Indian food many times.",
            "I preferred dosa when I visited Chennai last year.",
          ],
          speakingPrompt: "I have [Life experience with food or hobby]. I [Past preference] when I [Past event].",
          targetReferenceText:
            "I have tried South Indian food many times I preferred dosa when I visited Chennai last year",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I have enjoyed that movie yesterday.",
                correct_answer: false,
                explanation: "With 'yesterday', use past simple: 'I enjoyed that movie yesterday.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I prefer tea to coffee in the morning.",
                scrambled_words: ["morning", "coffee", "prefer", "tea", "the", "I", "to", "in"],
                hint: "Start with 'I prefer'",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "keen on",
              meaningLocal: "बहुत शौकीन",
              exampleSentence: "I am keen on learning guitar.",
            },
            {
              word: "fond of",
              meaningLocal: "का शौकीन / प्यार करना",
              exampleSentence: "She is fond of classical music.",
            },
            {
              word: "can't stand",
              meaningLocal: "बर्दाश्त नहीं कर सकना",
              exampleSentence: "I can't stand waiting in long queues.",
            },
            {
              word: "passionate about",
              meaningLocal: "के प्रति जुनूनी",
              exampleSentence: "He is passionate about cricket.",
            },
          ],
          grammarPoint: "Present Perfect Continuous",
          grammarExplanation:
            "Use present perfect continuous for preferences or interests that started in the past and continue now: 'I have been learning guitar for six months.' [HIGH-VALUE] Indian English often says 'I am learning guitar since six months' — use 'I have been learning guitar for six months.'",
          exampleSentences: [
            "I have been exploring new cuisines for a few months.",
            "She has been listening to classical music since childhood.",
          ],
          speakingPrompt:
            "I have been [Verb+ing] for [Duration]. She has been [Verb+ing] since [Time].",
          targetReferenceText:
            "I have been exploring new cuisines for a few months She has been listening to classical music since childhood",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am keen on cricket since I was ten.",
                correct_answer: false,
                explanation:
                  "Use present perfect continuous: 'I have been keen on cricket since I was ten.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "fond of", match: "का शौकीन" },
                  { word: "can't stand", match: "बर्दाश्त नहीं कर सकना" },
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
              word: "would rather",
              meaningLocal: "बजाय ... करना चाहूँगा",
              exampleSentence: "I would rather stay home than go out.",
            },
            {
              word: "fancy",
              meaningLocal: "मन करना / चाहना (कैज़ुअल)",
              exampleSentence: "Do you fancy trying that new café?",
            },
            {
              word: "taste",
              meaningLocal: "स्वाद / पसंद",
              exampleSentence: "We have similar tastes in music.",
            },
            {
              word: "recommend",
              meaningLocal: "सिफ़ारिश करना",
              exampleSentence: "Could you recommend a good restaurant?",
            },
          ],
          grammarPoint: "Modals for polite requests",
          grammarExplanation:
            "When asking about preferences, use polite modals: 'Could you recommend...?', 'Would you rather...?', 'Would you mind sharing...?' They sound friendly and respectful — much better than direct commands. [HIGH-VALUE] Indian English often says 'Tell me which restaurant is good' — say 'Could you recommend a good restaurant?'",
          exampleSentences: [
            "Could you recommend a vegetarian restaurant nearby?",
            "Would you rather watch a film or go for a walk?",
          ],
          speakingPrompt: "Could you recommend [Place or thing]? Would you rather [Option A] or [Option B]?",
          targetReferenceText:
            "Could you recommend a vegetarian restaurant nearby Would you rather watch a film or go for a walk",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "DragTheWord",
              data: {
                sentence: "___ you recommend a good book on cooking?",
                correct_word: "Could",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "क्या आप एक अच्छा रेस्तरां सुझा सकते हैं?",
                answer: "Could you recommend a good restaurant?",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "unless",
              meaningLocal: "जब तक नहीं / अगर नहीं",
              exampleSentence: "I won't try it unless you recommend it.",
            },
            {
              word: "as long as",
              meaningLocal: "जब तक / बशर्ते",
              exampleSentence: "I will join as long as it is not too spicy.",
            },
            {
              word: "whenever",
              meaningLocal: "जब भी",
              exampleSentence: "Whenever I visit Delhi, I eat street food.",
            },
            {
              word: "depends on",
              meaningLocal: "पर निर्भर करता है",
              exampleSentence: "My choice depends on the weather.",
            },
          ],
          grammarPoint: "First/Zero Conditionals",
          grammarExplanation:
            "Zero conditional for general truths about preferences: 'If I am tired, I prefer quiet music.' First conditional for real future choices: 'If the weather is nice, I will go for a walk.' Use present + will when a preference depends on a condition. [HIGH-VALUE] Indian English often says 'If weather will be nice I will go' — use present in the if-clause: 'If the weather is nice, I will go.'",
          exampleSentences: [
            "If I am tired, I prefer staying home.",
            "If the weather is nice this weekend, I will try that new café.",
          ],
          speakingPrompt: "If I am [State], I prefer [Choice]. If [Condition], I will [Future action].",
          targetReferenceText:
            "If I am tired I prefer staying home If the weather is nice this weekend I will try that new café",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["unless", "if", "whenever", "went"],
                odd: "went",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "My choice depends on the weather.",
                scrambled_words: ["weather", "depends", "the", "choice", "My", "on"],
                hint: "Start with 'My choice'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "personally",
              meaningLocal: "व्यक्तिगत रूप से",
              exampleSentence: "Personally, I prefer home-cooked meals.",
            },
            {
              word: "absolutely",
              meaningLocal: "बिल्कुल / पूरी तरह",
              exampleSentence: "I absolutely love South Indian breakfast.",
            },
            {
              word: "not really",
              meaningLocal: "ज़्यादा नहीं / ख़ास नहीं",
              exampleSentence: "I am not really fond of very spicy food.",
            },
            {
              word: "either way",
              meaningLocal: "किसी भी तरह / दोनों ठीक",
              exampleSentence: "Tea or coffee — either way is fine with me.",
            },
          ],
          grammarPoint: "Combining likes, dislikes, and preferences",
          grammarExplanation:
            "Boss lesson: share your preferences by combining present perfect experience, ongoing interest (present perfect continuous), a polite modal question, and a conditional choice into one natural conversation.",
          exampleSentences: [
            "I have tried that café before and I have been exploring new places lately.",
            "Could you recommend something mild? If the weather is nice, I will join you.",
          ],
          speakingPrompt:
            "Share preferences: mention past experience, ongoing interest, ask a polite recommendation, and add a conditional plan.",
          targetReferenceText:
            "I have tried that café before I have been exploring new restaurants lately Could you recommend something mild I prefer home cooked food but I absolutely love dosa If the weather is nice this weekend I will join you for lunch",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this a strong preferences boss answer?",
                sentence: "I have gone there yesterday I am exploring since months Tell good restaurant If weather nice I join.",
                correct_answer: false,
                explanation:
                  "Use 'I went there yesterday', 'I have been exploring for months', 'Could you recommend a good restaurant?', and 'If the weather is nice, I will join.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "personally", match: "व्यक्तिगत रूप से" },
                  { word: "either way", match: "किसी भी तरह" },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      slug: "giving-advice-suggestions",
      title: "Giving Advice & Suggestions",
      levelTier: "5-7",
      order: 2,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "suggest",
              meaningLocal: "सुझाव देना",
              exampleSentence: "I suggest taking a short break.",
            },
            {
              word: "advice",
              meaningLocal: "सलाह",
              exampleSentence: "That is good advice for exam preparation.",
            },
            {
              word: "ought to",
              meaningLocal: "चाहिए (सलाह)",
              exampleSentence: "You ought to speak to your manager.",
            },
            {
              word: "should",
              meaningLocal: "चाहिए",
              exampleSentence: "You should drink more water in summer.",
            },
          ],
          grammarPoint: "Present Perfect vs Past Simple",
          grammarExplanation:
            "Use present perfect when giving advice based on experience: 'I have handled this before, so I suggest...' Use past simple for a finished event: 'I spoke to HR last week and they helped.' [HIGH-VALUE] Indian English often says 'I have spoken to HR yesterday' — with 'yesterday', use past simple: 'I spoke to HR yesterday.'",
          exampleSentences: [
            "I have given this advice before and it usually helps.",
            "I spoke to my mentor last month about career choices.",
          ],
          speakingPrompt: "I have [Past experience]. I [Past action] last [Time period] about [Topic].",
          targetReferenceText:
            "I have given this advice before and it usually helps I spoke to my mentor last month about career choices",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I have met the counsellor last Friday.",
                correct_answer: false,
                explanation: "With 'last Friday', use past simple: 'I met the counsellor last Friday.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "You ___ drink more water in summer.",
                correct_word: "should",
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "considering",
              meaningLocal: "विचार कर रहा",
              exampleSentence: "I have been considering a career change.",
            },
            {
              word: "weighing up",
              meaningLocal: "तौलना / सोच-समझकर तय करना",
              exampleSentence: "She has been weighing up her options.",
            },
            {
              word: "been thinking",
              meaningLocal: "सोच रहा हूँ (लगातार)",
              exampleSentence: "I have been thinking about your suggestion.",
            },
            {
              word: "looking into",
              meaningLocal: "जाँच कर रहा / देख रहा",
              exampleSentence: "We have been looking into online courses.",
            },
          ],
          grammarPoint: "Present Perfect Continuous",
          grammarExplanation:
            "Use present perfect continuous when advice relates to ongoing reflection: 'I have been thinking about your problem.' It shows the thought process is still active. [HIGH-VALUE] Indian English often says 'I am thinking about your problem since morning' — use 'I have been thinking about your problem since morning.'",
          exampleSentences: [
            "I have been considering your idea for a few days.",
            "We have been looking into better study methods since last term.",
          ],
          speakingPrompt:
            "I have been [Verb+ing] about [Topic] for [Duration]. We have been [Verb+ing] since [Time].",
          targetReferenceText:
            "I have been considering your idea for a few days We have been looking into better study methods since last term",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct English?",
                sentence: "I am weighing up options since last week.",
                correct_answer: false,
                explanation:
                  "Use present perfect continuous: 'I have been weighing up options since last week.'",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "I have been thinking about your suggestion.",
                scrambled_words: ["suggestion", "been", "thinking", "your", "about", "I", "have"],
                hint: "Start with 'I have'",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "perhaps",
              meaningLocal: "शायद",
              exampleSentence: "Perhaps you could try speaking slower.",
            },
            {
              word: "might want to",
              meaningLocal: "शायद ... करना चाहें",
              exampleSentence: "You might want to practise every day.",
            },
            {
              word: "how about",
              meaningLocal: "क्या ख्याल है",
              exampleSentence: "How about joining a study group?",
            },
            {
              word: "shall we",
              meaningLocal: "क्या हम ... करें",
              exampleSentence: "Shall we review the plan together?",
            },
          ],
          grammarPoint: "Modals for polite requests",
          grammarExplanation:
            "When giving advice, soften it with polite modals: 'You might want to...', 'Could you try...?', 'Would you consider...?' Direct orders sound harsh in English conversation. [HIGH-VALUE] Indian English often says 'You do practice daily' as advice — say 'You might want to practise daily' or 'Could you try practising daily?'",
          exampleSentences: [
            "You might want to prepare a list of questions first.",
            "Could you try explaining the problem more clearly?",
          ],
          speakingPrompt: "You might want to [Suggestion]. Could you try [Action]?",
          targetReferenceText:
            "You might want to prepare a list of questions first Could you try explaining the problem more clearly",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "शायद आप रोज़ अभ्यास करना चाहें।",
                answer: "You might want to practise every day.",
              },
            },
            {
              gameType: "OddOneOut",
              data: {
                words: ["perhaps", "might", "could", "went"],
                odd: "went",
              },
            },
          ],
        },
        {
          lessonNumber: 4,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "otherwise",
              meaningLocal: "वरना / अन्यथा",
              exampleSentence: "Leave early, otherwise you will miss the train.",
            },
            {
              word: "in that case",
              meaningLocal: "उस स्थिति में",
              exampleSentence: "In that case, I suggest postponing the meeting.",
            },
            {
              word: "as soon as",
              meaningLocal: "जैसे ही",
              exampleSentence: "Call me as soon as you arrive.",
            },
            {
              word: "make sure",
              meaningLocal: "पक्का करना / ध्यान रखना",
              exampleSentence: "Make sure you save your work.",
            },
          ],
          grammarPoint: "First/Zero Conditionals",
          grammarExplanation:
            "Use first conditional when advice depends on a real future outcome: 'If you practise daily, you will improve.' Zero conditional for general advice truths: 'If you skip breakfast, you feel tired.' [HIGH-VALUE] Indian English often says 'If you will practise daily you improve' — use present in the if-clause: 'If you practise daily, you will improve.'",
          exampleSentences: [
            "If you prepare well, you will feel more confident.",
            "If you skip revision, you usually regret it later.",
          ],
          speakingPrompt: "If you [Condition], you will [Result]. If you [Habit], you usually [Outcome].",
          targetReferenceText:
            "If you prepare well you will feel more confident If you skip revision you usually regret it later",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct conditional advice?",
                sentence: "If you will study hard you will pass.",
                correct_answer: false,
                explanation: "Use present in the if-clause: 'If you study hard, you will pass.'",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "otherwise", match: "वरना" },
                  { word: "make sure", match: "पक्का करना" },
                ],
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "5-7",
          vocabulary: [
            {
              word: "honestly",
              meaningLocal: "ईमानदारी से",
              exampleSentence: "Honestly, I think you should take a break.",
            },
            {
              word: "worth trying",
              meaningLocal: "कोशिश करने लायक",
              exampleSentence: "It is worth trying a different approach.",
            },
            {
              word: "step by step",
              meaningLocal: "क़दम दर क़दम",
              exampleSentence: "Take it step by step and you will manage.",
            },
            {
              word: "keep in mind",
              meaningLocal: "ध्यान में रखना",
              exampleSentence: "Keep in mind that progress takes time.",
            },
          ],
          grammarPoint: "Combining advice and suggestions",
          grammarExplanation:
            "Boss lesson: give helpful advice by combining present perfect experience, ongoing reflection (present perfect continuous), a polite modal suggestion, and a conditional outcome into one supportive response.",
          exampleSentences: [
            "I have faced this before and I have been thinking about your situation.",
            "You might want to speak to your manager. If you prepare well, you will feel more confident.",
          ],
          speakingPrompt:
            "Give advice: mention past experience, ongoing thought, a polite suggestion, and a conditional result.",
          targetReferenceText:
            "I have faced this problem before I have been thinking about your situation honestly You might want to speak to your manager first Could you try preparing a short list of points If you prepare well you will feel much more confident",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "अगर आप अच्छी तैयारी करेंगे तो आप आत्मविश्वास महसूस करेंगे।",
                answer: "If you prepare well, you will feel more confident.",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this strong advice-giving language?",
                sentence: "I am thinking since morning You do speak manager If you will prepare you confident.",
                correct_answer: false,
                explanation:
                  "Use 'I have been thinking since morning', 'You might want to speak to your manager', and 'If you prepare, you will feel confident.'",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "explaining-problems-solutions",
      title: "Explaining Problems & Solutions",
      levelTier: "8-10",
      order: 3,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "issue",
              meaningLocal: "समस्या / मुद्दा",
              exampleSentence: "The main issue is poor communication.",
            },
            {
              word: "solve",
              meaningLocal: "हल करना",
              exampleSentence: "We need to solve this before the deadline.",
            },
            {
              word: "approach",
              meaningLocal: "तरीका / दृष्टिकोण",
              exampleSentence: "A different approach might work better.",
            },
            {
              word: "alternative",
              meaningLocal: "विकल्प",
              exampleSentence: "Is there an alternative to this plan?",
            },
          ],
          grammarPoint: "Second Conditionals",
          grammarExplanation:
            "Use second conditional for hypothetical solutions: 'If I were you, I would raise the issue calmly.' It discusses unreal or imagined situations politely. [HIGH-VALUE] Indian English often says 'If I was you, I would complain' — in formal English use 'If I were you, I would raise the issue calmly.'",
          exampleSentences: [
            "If I were you, I would explain the problem to your team lead.",
            "If we had more time, we would try a different approach.",
          ],
          speakingPrompt: "If I were you, I would [Solution]. If we had [Resource], we would [Action].",
          targetReferenceText:
            "If I were you I would explain the problem to your team lead If we had more time we would try a different approach",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was you, I would ignore the issue.",
                correct_answer: false,
                explanation: "Use 'If I were you' in formal English when giving hypothetical advice.",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "If I were you, I would raise the issue calmly.",
                scrambled_words: ["calmly", "I", "you", "the", "were", "raise", "If", "would", "issue"],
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
              word: "had broken",
              meaningLocal: "टूट चुका था (past perfect)",
              exampleSentence: "The printer had broken before the meeting started.",
            },
            {
              word: "had tried",
              meaningLocal: "कोशिश कर चुका था",
              exampleSentence: "We had tried restarting it twice.",
            },
            {
              word: "had failed",
              meaningLocal: "असफल हो चुका था",
              exampleSentence: "The backup plan had failed by then.",
            },
            {
              word: "had noticed",
              meaningLocal: "ध्यान दे चुका था",
              exampleSentence: "She had noticed the error earlier that day.",
            },
          ],
          grammarPoint: "Past Perfect",
          grammarExplanation:
            "Use past perfect to show which problem happened first: 'The system had crashed before IT arrived.' It clarifies the timeline when explaining what went wrong. [HIGH-VALUE] Indian English often says 'The system crashed before IT had arrived' when the crash came first — use 'The system had crashed before IT arrived.'",
          exampleSentences: [
            "The server had failed before anyone noticed the outage.",
            "We had tried three fixes before calling technical support.",
          ],
          speakingPrompt:
            "The [System] had [Past participle] before [Second event]. We had [Past participle] before [Action].",
          targetReferenceText:
            "The server had failed before anyone noticed the outage We had tried three fixes before calling technical support",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "had broken", match: "टूट चुका था" },
                  { word: "had noticed", match: "ध्यान दे चुका था" },
                ],
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मीटिंग शुरू होने से पहले प्रिंटर खराब हो चुका था।",
                answer: "The printer had broken before the meeting started.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "was fixed",
              meaningLocal: "ठीक किया गया (passive)",
              exampleSentence: "The bug was fixed within an hour.",
            },
            {
              word: "was caused",
              meaningLocal: "की वजह से हुआ",
              exampleSentence: "The delay was caused by a network failure.",
            },
            {
              word: "was reported",
              meaningLocal: "रिपोर्ट किया गया",
              exampleSentence: "The issue was reported to the help desk.",
            },
            {
              word: "was resolved",
              meaningLocal: "हल किया गया",
              exampleSentence: "The complaint was resolved by Friday.",
            },
          ],
          grammarPoint: "Passive voice",
          grammarExplanation:
            "Use passive voice when explaining problems at work — the focus is on what happened, not who did it: 'The issue was reported', 'The error was caused by a typo.' Common in professional updates. [HIGH-VALUE] Indian English often says 'The issue reported yesterday' — use 'The issue was reported yesterday.'",
          exampleSentences: [
            "The network outage was caused by a faulty router.",
            "The ticket was resolved before the client called again.",
          ],
          speakingPrompt: "The [Problem] was [Past participle] by [Cause]. The [Ticket] was [Past participle].",
          targetReferenceText:
            "The network outage was caused by a faulty router The ticket was resolved before the client called again",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct passive voice?",
                sentence: "The error caused by a missing file.",
                correct_answer: false,
                explanation: "Use 'was caused': 'The error was caused by a missing file.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "The complaint ___ resolved by Friday.",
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
              word: "explained",
              meaningLocal: "समझाया (reported)",
              exampleSentence: "She explained that the deadline had moved.",
            },
            {
              word: "mentioned",
              meaningLocal: "उल्लेख किया",
              exampleSentence: "He mentioned that the team was understaffed.",
            },
            {
              word: "suggested",
              meaningLocal: "सुझाव दिया (reported)",
              exampleSentence: "They suggested that we reschedule the launch.",
            },
            {
              word: "admitted",
              meaningLocal: "स्वीकार किया",
              exampleSentence: "The vendor admitted that the shipment was delayed.",
            },
          ],
          grammarPoint: "Reported speech",
          grammarExplanation:
            "When explaining what someone said about a problem, shift tenses back: 'She said the system was down' (not 'is down'). Use 'explained', 'mentioned', 'suggested', and 'admitted' to report conversations clearly. [HIGH-VALUE] Indian English often keeps present tense: 'He said the server is down' — use backshift: 'He said the server was down.'",
          exampleSentences: [
            "The manager explained that the project had fallen behind schedule.",
            "She mentioned that a new solution was being tested.",
          ],
          speakingPrompt: "The manager explained that [Reported clause]. She mentioned that [Reported fact].",
          targetReferenceText:
            "The manager explained that the project had fallen behind schedule She mentioned that a new solution was being tested",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["explained", "mentioned", "suggested", "explains"],
                odd: "explains",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "The vendor admitted that the shipment was delayed.",
                scrambled_words: ["delayed", "admitted", "shipment", "that", "The", "the", "was", "vendor"],
                hint: "Start with 'The vendor'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "root cause",
              meaningLocal: "मूल कारण",
              exampleSentence: "We need to find the root cause of the failure.",
            },
            {
              word: "workaround",
              meaningLocal: "अस्थायी समाधान",
              exampleSentence: "Is there a workaround until the fix is ready?",
            },
            {
              word: "escalate",
              meaningLocal: "ऊपर तक पहुँचाना",
              exampleSentence: "Should we escalate this to senior management?",
            },
            {
              word: "prevent",
              meaningLocal: "रोकना / बचाना",
              exampleSentence: "How can we prevent this from happening again?",
            },
          ],
          grammarPoint: "Combining problem explanation (advanced register)",
          grammarExplanation:
            "Boss lesson: explain a workplace problem with two professional questions — a hypothetical about how you would handle it and a passive question about how the issue was resolved.",
          exampleSentences: [
            "If you were leading this project, how would you address the delay?",
            "How was the outage resolved after the server had failed?",
          ],
          speakingPrompt:
            "Explain a problem with two questions: a hypothetical about handling it, and how it was resolved.",
          targetReferenceText:
            "If you were leading this project how would you address the delay How was the outage resolved after the server had failed",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "मूल कारण क्या था?",
                answer: "What was the root cause?",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a problem-solving boss lesson?",
                sentence: "If I was you I ignore the outage The error caused by typo.",
                correct_answer: false,
                explanation: "Use 'If I were you' and passive voice: 'The error was caused by a typo.'",
              },
            },
          ],
        },
      ],
    },
    {
      slug: "storytelling-anecdotes",
      title: "Storytelling & Anecdotes",
      levelTier: "8-10",
      order: 4,
      lessons: [
        {
          lessonNumber: 1,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "anecdote",
              meaningLocal: "छोटी दिलचस्प कहानी",
              exampleSentence: "Let me share a funny anecdote from college.",
            },
            {
              word: "memorable",
              meaningLocal: "यादगार",
              exampleSentence: "It was a memorable trip to the hills.",
            },
            {
              word: "imagine",
              meaningLocal: "कल्पना करना",
              exampleSentence: "Imagine you were stuck in traffic for hours.",
            },
            {
              word: "would have",
              meaningLocal: "होता (कल्पनात्मक अतीत)",
              exampleSentence: "I would have laughed if I had been there.",
            },
          ],
          grammarPoint: "Second Conditionals",
          grammarExplanation:
            "Use second conditional when telling stories hypothetically: 'If I were you, I would have stayed longer.' It adds colour and reflection to anecdotes. [HIGH-VALUE] Indian English often says 'If I was you I would stayed longer' — use 'If I were you, I would have stayed longer.'",
          exampleSentences: [
            "If I were you, I would have taken more photos on that trip.",
            "If the weather had been better, we would have stayed outdoors.",
          ],
          speakingPrompt: "If I were you, I would have [Past action]. If [Condition] had been [State], we would have [Result].",
          targetReferenceText:
            "If I were you I would have taken more photos on that trip If the weather had been better we would have stayed outdoors",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct formal English?",
                sentence: "If I was you, I would have told that story differently.",
                correct_answer: false,
                explanation: "Use 'If I were you' in formal storytelling and reflection.",
              },
            },
            {
              gameType: "WordMatch",
              data: {
                pairs: [
                  { word: "anecdote", match: "छोटी दिलचस्प कहानी" },
                  { word: "memorable", match: "यादगार" },
                ],
              },
            },
          ],
        },
        {
          lessonNumber: 2,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "had happened",
              meaningLocal: "हो चुका था",
              exampleSentence: "The funniest thing had happened before we arrived.",
            },
            {
              word: "had left",
              meaningLocal: "जा चुका था",
              exampleSentence: "Everyone had left by the time I got there.",
            },
            {
              word: "had forgotten",
              meaningLocal: "भूल चुका था",
              exampleSentence: "I had forgotten my speech notes at home.",
            },
            {
              word: "had arrived",
              meaningLocal: "पहुँच चुका था",
              exampleSentence: "The guest of honour had arrived early.",
            },
          ],
          grammarPoint: "Past Perfect",
          grammarExplanation:
            "Use past perfect to set the order of events in a story: 'I had forgotten my notes before the speech started.' The earlier action takes past perfect. [HIGH-VALUE] Indian English often says 'I forgot my notes before the speech had started' when forgetting came first — use 'I had forgotten my notes before the speech started.'",
          exampleSentences: [
            "I had forgotten my umbrella before the rain started.",
            "The audience had laughed before the speaker even finished the joke.",
          ],
          speakingPrompt:
            "I had [Past participle] before [Second event]. The [Subject] had [Past participle] before [Event].",
          targetReferenceText:
            "I had forgotten my umbrella before the rain started The audience had laughed before the speaker even finished the joke",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "Everyone had left by the time I got there.",
                scrambled_words: ["there", "left", "time", "got", "Everyone", "the", "had", "I", "by"],
                hint: "Start with 'Everyone'",
              },
            },
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "बारिश शुरू होने से पहले मैं अपना छाता भूल चुका था।",
                answer: "I had forgotten my umbrella before the rain started.",
              },
            },
          ],
        },
        {
          lessonNumber: 3,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "was told",
              meaningLocal: "बताया गया (passive)",
              exampleSentence: "I was told the funniest story at the wedding.",
            },
            {
              word: "was heard",
              meaningLocal: "सुना गया",
              exampleSentence: "Laughter was heard from the next room.",
            },
            {
              word: "was admired",
              meaningLocal: "की प्रशंसा की गई",
              exampleSentence: "Her storytelling was admired by everyone.",
            },
            {
              word: "was laughed at",
              meaningLocal: "पर हँसी गई",
              exampleSentence: "The joke was laughed at by the whole table.",
            },
          ],
          grammarPoint: "Passive voice",
          grammarExplanation:
            "Passive voice adds drama in storytelling: 'I was told a secret', 'The song was played again.' Focus shifts to the experience, not who did the action. [HIGH-VALUE] Indian English often says 'I told the funniest story at wedding' when you received it — say 'I was told the funniest story at the wedding.'",
          exampleSentences: [
            "I was told the most embarrassing story about my cousin.",
            "The old song was played again and everyone sang along.",
          ],
          speakingPrompt: "I was [Past participle] [Story detail]. The [Noun] was [Past participle] and everyone [Reaction].",
          targetReferenceText:
            "I was told the most embarrassing story about my cousin The old song was played again and everyone sang along",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct passive voice in a story?",
                sentence: "Her performance admired by everyone at the event.",
                correct_answer: false,
                explanation: "Use 'was admired': 'Her performance was admired by everyone at the event.'",
              },
            },
            {
              gameType: "DragTheWord",
              data: {
                sentence: "Laughter ___ heard from the next room.",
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
              word: "recalled",
              meaningLocal: "याद किया (reported)",
              exampleSentence: "She recalled that the train had been delayed.",
            },
            {
              word: "whispered",
              meaningLocal: "फुसफुसाया",
              exampleSentence: "He whispered that a surprise was planned.",
            },
            {
              word: "exclaimed",
              meaningLocal: "चिल्लाकर कहा",
              exampleSentence: "They exclaimed that it was the best meal ever.",
            },
            {
              word: "described",
              meaningLocal: "वर्णन किया",
              exampleSentence: "He described how the crowd had cheered.",
            },
          ],
          grammarPoint: "Reported speech",
          grammarExplanation:
            "When retelling anecdotes, report what people said with shifted tenses: 'She recalled that the train had been delayed.' Use vivid reporting verbs — 'whispered', 'exclaimed', 'described' — to bring stories alive. [HIGH-VALUE] Indian English often says 'She said the train is delayed' in a past story — use 'She said the train was delayed' or 'She recalled that the train had been delayed.'",
          exampleSentences: [
            "My uncle recalled that he had missed the bus by two minutes.",
            "She exclaimed that it was the funniest thing she had ever seen.",
          ],
          speakingPrompt: "My uncle recalled that [Reported clause]. She exclaimed that [Reported reaction].",
          targetReferenceText:
            "My uncle recalled that he had missed the bus by two minutes She exclaimed that it was the funniest thing she had ever seen",
          passThresholdUI: null,
          quizConfig: [
            {
              gameType: "OddOneOut",
              data: {
                words: ["recalled", "whispered", "exclaimed", "recalls"],
                odd: "recalls",
              },
            },
            {
              gameType: "SentenceScramble",
              data: {
                correct_sentence: "He described how the crowd had cheered.",
                scrambled_words: ["cheered", "described", "crowd", "how", "the", "He", "had"],
                hint: "Start with 'He described'",
              },
            },
          ],
        },
        {
          lessonNumber: 5,
          levelTier: "8-10",
          vocabulary: [
            {
              word: "punchline",
              meaningLocal: "चुटकुले की आखिरी पंक्ति",
              exampleSentence: "Everyone waited for the punchline.",
            },
            {
              word: "twist",
              meaningLocal: "अचानक मोड़",
              exampleSentence: "The story had an unexpected twist at the end.",
            },
            {
              word: "flashback",
              meaningLocal: "पुरानी याद",
              exampleSentence: "The tale began with a flashback to childhood.",
            },
            {
              word: "cliffhanger",
              meaningLocal: "रोमांचक अधूरा अंत",
              exampleSentence: "She ended the anecdote on a cliffhanger.",
            },
          ],
          grammarPoint: "Combining storytelling (advanced register)",
          grammarExplanation:
            "Boss lesson: tell a story with two professional questions — a hypothetical about how you would retell it, and a passive question about how the audience reacted.",
          exampleSentences: [
            "If you were telling this story at a dinner party, how would you build up to the punchline?",
            "How was the anecdote received when it was shared at the team meeting?",
          ],
          speakingPrompt:
            "Tell a story with two questions: a hypothetical about retelling it, and how the audience reacted.",
          targetReferenceText:
            "If you were telling this story at a dinner party how would you build up to the punchline How was the anecdote received when it was shared at the team meeting",
          passThresholdUI: 80,
          quizConfig: [
            {
              gameType: "TranslatePhrase",
              data: {
                phrase: "कहानी का अंत बहुत दिलचस्प था।",
                answer: "The ending of the story was very interesting.",
              },
            },
            {
              gameType: "TrueFalse",
              data: {
                prompt: "Is this correct for a storytelling boss lesson?",
                sentence: "If I was you I tell story fast The joke laughed by everyone.",
                correct_answer: false,
                explanation: "Use 'If I were you, I would tell the story slowly' and 'The joke was laughed at by everyone.'",
              },
            },
          ],
        },
      ],
    },
  ],
};
