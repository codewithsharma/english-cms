import type { TopicContent } from "./types";

export const course4Topics34: TopicContent[] = [
  {
    slug: "restaurants-ordering-food",
    title: "Restaurants & Ordering Food",
    levelTier: "5-7",
    order: 3,
    lessons: [
      {
        lessonNumber: 1,
        levelTier: "5-7",
        vocabulary: [
          {
            word: "menu",
            meaningLocal: "मेन्यू / भोजन सूची",
            exampleSentence: "Could I see the menu please?",
          },
          {
            word: "order",
            meaningLocal: "ऑर्डर करना",
            exampleSentence: "I would like to order the thali.",
          },
          {
            word: "bill",
            meaningLocal: "बिल / हिसाब",
            exampleSentence: "Could we have the bill please?",
          },
          {
            word: "waiter",
            meaningLocal: "वेटर / परोसने वाला",
            exampleSentence: "The waiter brought our drinks quickly.",
          },
        ],
        grammarPoint: "Present Perfect vs Past Simple [HV]",
        grammarExplanation:
          "Use present perfect for restaurant experience without a finished time: 'I have eaten here many times.' Use past simple with a finished time: 'I ordered the thali yesterday.' Indian English often says 'I have ordered food yesterday' — use past simple with 'yesterday'.",
        exampleSentences: [
          "I have eaten at this restaurant many times.",
          "I ordered the paneer tikka yesterday evening.",
        ],
        speakingPrompt: "I have [Restaurant experience]. I [Past order] [Finished time].",
        targetReferenceText:
          "I have eaten at this restaurant many times I ordered the paneer tikka yesterday evening",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct English?",
              sentence: "I have ordered the thali yesterday.",
              correct_answer: false,
              explanation:
                "With 'yesterday', use past simple: 'I ordered the thali yesterday.'",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "I have eaten at this restaurant before.",
              scrambled_words: ["before", "restaurant", "this", "at", "eaten", "have", "I"],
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
            word: "waiting",
            meaningLocal: "इंतज़ार कर रहा",
            exampleSentence: "I have been waiting for our table.",
          },
          {
            word: "serving",
            meaningLocal: "परोस रहा",
            exampleSentence: "They have been serving customers all evening.",
          },
          {
            word: "preparing",
            meaningLocal: "तैयार कर रहा",
            exampleSentence: "The chef has been preparing our order.",
          },
          {
            word: "reserving",
            meaningLocal: "आरक्षित कर रहा",
            exampleSentence: "We have been reserving tables for large groups.",
          },
        ],
        grammarPoint: "Present Perfect Continuous [HV]",
        grammarExplanation:
          "Use present perfect continuous for ongoing restaurant situations: 'I have been waiting for our table for twenty minutes.' Indian English often says 'I am waiting since six PM' — use 'I have been waiting since six PM'.",
        exampleSentences: [
          "I have been waiting for our table for twenty minutes.",
          "The chef has been preparing our meal since we arrived.",
        ],
        speakingPrompt:
          "I have been [Verb+ing] for [Duration]. The [Person] has been [Verb+ing] since [Time].",
        targetReferenceText:
          "I have been waiting for our table for twenty minutes The chef has been preparing our meal since we arrived",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct English?",
              sentence: "I am waiting for our table since six PM.",
              correct_answer: false,
              explanation:
                "Use present perfect continuous: 'I have been waiting for our table since six PM.'",
            },
          },
          {
            gameType: "WordMatch",
            data: {
              pairs: [
                { word: "preparing", match: "तैयार कर रहा" },
                { word: "serving", match: "परोस रहा" },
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
            word: "recommend",
            meaningLocal: "सिफ़ारिश करना",
            exampleSentence: "Could you recommend a vegetarian dish?",
          },
          {
            word: "bring",
            meaningLocal: "लाना",
            exampleSentence: "Could you bring some water please?",
          },
          {
            word: "special",
            meaningLocal: "विशेष / स्पेशल",
            exampleSentence: "What is the chef special today?",
          },
          {
            word: "portion",
            meaningLocal: "हिस्सा / मात्रा",
            exampleSentence: "Could I have a smaller portion please?",
          },
        ],
        grammarPoint: "Modals for polite requests",
        grammarExplanation:
          "When ordering food, use polite modals: 'Could I see the menu?', 'Would you mind bringing some water?' They sound friendly and respectful — much better than direct commands in a restaurant.",
        exampleSentences: [
          "Could I see the menu please?",
          "Would you mind recommending a mild dish?",
        ],
        speakingPrompt: "Could I [Request]? Would you mind [Request]?",
        targetReferenceText:
          "Could I see the menu please Would you mind recommending a mild dish",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "DragTheWord",
            data: {
              sentence: "___ you recommend a vegetarian dish?",
              correct_word: "Could",
            },
          },
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this a polite way to order?",
              sentence: "Give me the menu and bring water now.",
              correct_answer: false,
              explanation:
                "Use polite modals: 'Could I see the menu please? Could you bring some water?'",
            },
          },
        ],
      },
      {
        lessonNumber: 4,
        levelTier: "5-7",
        vocabulary: [
          {
            word: "spicy",
            meaningLocal: "मसालेदार / तीखा",
            exampleSentence: "If the dish is too spicy, ask for raita.",
          },
          {
            word: "dessert",
            meaningLocal: "मिठाई / डेज़र्ट",
            exampleSentence: "If you finish early, you will have time for dessert.",
          },
          {
            word: "dish",
            meaningLocal: "व्यंजन / डिश",
            exampleSentence: "If you order the thali, you get many dishes.",
          },
          {
            word: "appetiser",
            meaningLocal: "शुरुआती व्यंजन",
            exampleSentence: "When you sit down, they serve an appetiser.",
          },
        ],
        grammarPoint: "First and zero conditionals",
        grammarExplanation:
          "Zero conditional for general restaurant facts: 'If you order the thali, you get rice and bread.' First conditional for real outcomes: 'If you ask for less spice, the chef will adjust it.' Use present + will for choices that depend on what you order.",
        exampleSentences: [
          "If you order the chef special, you will get a free dessert.",
          "If the food is too spicy, ask the waiter for yoghurt.",
        ],
        speakingPrompt: "If you [Present action], you will [Result]. If [Condition], [Advice].",
        targetReferenceText:
          "If you order the chef special you will get a free dessert If the food is too spicy ask the waiter for yoghurt",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this a correct first conditional?",
              sentence: "If you will order the thali, you get dessert.",
              correct_answer: false,
              explanation:
                "Use present in the if-clause: 'If you order the thali, you will get dessert.'",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "If you ask for less spice, the chef will adjust it.",
              scrambled_words: ["it", "adjust", "will", "chef", "the", "spice", "less", "for", "ask", "you", "If"],
              hint: "Start with 'If you'",
            },
          },
        ],
      },
      {
        lessonNumber: 5,
        levelTier: "5-7",
        vocabulary: [
          {
            word: "cuisine",
            meaningLocal: "व्यंजन शैली / खाना",
            exampleSentence: "This restaurant serves South Indian cuisine.",
          },
          {
            word: "reservation",
            meaningLocal: "आरक्षण / बुकिंग",
            exampleSentence: "I made a reservation for seven this evening.",
          },
          {
            word: "vegetarian",
            meaningLocal: "शाकाहारी",
            exampleSentence: "Do you have vegetarian options on the menu?",
          },
          {
            word: "delicious",
            meaningLocal: "स्वादिष्ट",
            exampleSentence: "The biryani here is absolutely delicious.",
          },
        ],
        grammarPoint: "Combining restaurant ordering language",
        grammarExplanation:
          "Boss lesson: order at a restaurant by combining dining experience (present perfect), ongoing waiting (present perfect continuous), polite modal requests, and a conditional tip about the menu — the pattern waiters expect in a busy restaurant.",
        exampleSentences: [
          "I have eaten here before and I have been waiting for our table for twenty minutes.",
          "Could I see the menu please? If you order the chef special, you will get a free dessert.",
        ],
        speakingPrompt:
          "Order at a restaurant: mention past visits, ongoing wait, a polite request, and a conditional menu tip.",
        targetReferenceText:
          "I have eaten at this restaurant many times I ordered the thali yesterday evening I have been waiting for our table for twenty minutes Could I see the menu please If you order the chef special you will get a free dessert",
        passThresholdUI: 80,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this a strong restaurant ordering exchange?",
              sentence: "I am waiting since six PM give menu if order special you get dessert I have eat here yesterday.",
              correct_answer: false,
              explanation:
                "Use 'I have been waiting since six PM', 'Could I see the menu?', 'If you order the special, you will get dessert', and past simple with 'yesterday'.",
            },
          },
          {
            gameType: "TranslatePhrase",
            data: {
              phrase: "क्या मैं मेन्यू देख सकता हूँ कृपया?",
              answer: "Could I see the menu please?",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "tourist-attractions-getting-lost",
    title: "Tourist Attractions & Getting Lost",
    levelTier: "8-10",
    order: 4,
    lessons: [
      {
        lessonNumber: 1,
        levelTier: "8-10",
        vocabulary: [
          {
            word: "monument",
            meaningLocal: "स्मारक",
            exampleSentence: "If I were you, I would visit the monument early.",
          },
          {
            word: "landmark",
            meaningLocal: "लैंडमार्क / पहचान स्थल",
            exampleSentence: "If we were lost, we would look for a famous landmark.",
          },
          {
            word: "tourist",
            meaningLocal: "पर्यटक",
            exampleSentence: "If I were a tourist here, I would buy a city map.",
          },
          {
            word: "guide",
            meaningLocal: "गाइड / मार्गदर्शक",
            exampleSentence: "If we hired a guide, we would learn more history.",
          },
        ],
        grammarPoint: "Second conditionals [HV]",
        grammarExplanation:
          "Use second conditional for hypothetical sightseeing advice: 'If I were you, I would ask at the information desk.' Indian English often says 'If I was you' — in formal English use 'If I were you'.",
        exampleSentences: [
          "If I were you, I would visit the old fort before noon.",
          "If we were lost near the monument, we would ask a local guide.",
        ],
        speakingPrompt: "If I were you, I would [Action]. If we were [Situation], we would [Action].",
        targetReferenceText:
          "If I were you I would visit the old fort before noon If we were lost near the monument we would ask a local guide",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct formal English?",
              sentence: "If I was you, I would ignore the tourist information desk.",
              correct_answer: false,
              explanation: "Use 'If I were you' in formal English.",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "If we were lost, we would ask a local guide.",
              scrambled_words: ["guide", "local", "a", "ask", "would", "we", "lost", "were", "we", "If"],
              hint: "Start with 'If we'",
            },
          },
        ],
      },
      {
        lessonNumber: 2,
        levelTier: "8-10",
        vocabulary: [
          {
            word: "visited",
            meaningLocal: "दौरा किया (past perfect)",
            exampleSentence: "We had visited the museum before the gates closed.",
          },
          {
            word: "wandered",
            meaningLocal: "भटक गया",
            exampleSentence: "I had wandered away from the group before I realised.",
          },
          {
            word: "realised",
            meaningLocal: "एहसास हुआ",
            exampleSentence: "She had realised she was lost only after an hour.",
          },
          {
            word: "retraced",
            meaningLocal: "वापस रास्ता ढूँढा",
            exampleSentence: "We had retraced our steps to the main entrance.",
          },
        ],
        grammarPoint: "Past perfect",
        grammarExplanation:
          "Use past perfect for the earlier of two past sightseeing events: 'We had visited the temple before the tour bus left.' The earlier action takes 'had + past participle'. Indian English often uses two past simple verbs — past perfect shows clear order.",
        exampleSentences: [
          "We had visited the palace before the afternoon crowds arrived.",
          "I had wandered off the path before I realised I was lost.",
        ],
        speakingPrompt: "We had [Earlier action] before [Later event]. I had [Earlier action] before [Realisation].",
        targetReferenceText:
          "We had visited the palace before the afternoon crowds arrived I had wandered off the path before I realised I was lost",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct for showing event order?",
              sentence: "We visited the palace before the crowds had arrived.",
              correct_answer: false,
              explanation:
                "The earlier visit needs past perfect: 'We had visited the palace before the crowds arrived.'",
            },
          },
          {
            gameType: "DragTheWord",
            data: {
              sentence: "I ___ wandered away from the group before I realised I was lost.",
              correct_word: "had",
            },
          },
        ],
      },
      {
        lessonNumber: 3,
        levelTier: "8-10",
        vocabulary: [
          {
            word: "built",
            meaningLocal: "बनाया गया (passive)",
            exampleSentence: "The fort was built in the seventeenth century.",
          },
          {
            word: "designed",
            meaningLocal: "डिज़ाइन किया गया",
            exampleSentence: "The gardens were designed by a famous architect.",
          },
          {
            word: "protected",
            meaningLocal: "संरक्षित",
            exampleSentence: "This site is protected by the government.",
          },
          {
            word: "crowded",
            meaningLocal: "भीड़भाड़ वाला",
            exampleSentence: "The main square is crowded during festivals.",
          },
        ],
        grammarPoint: "Passive voice",
        grammarExplanation:
          "Use passive voice when the attraction matters more than who built it: 'The temple was built in the sixteenth century.' 'Tourists are guided through the museum every hour.' Passive is natural for signs, guides, and historical facts.",
        exampleSentences: [
          "The old fort was built over four hundred years ago.",
          "Visitors are guided through the palace in small groups.",
        ],
        speakingPrompt: "The [Place] was [Past participle] [Time/detail]. [People] are [Past participle] [Process].",
        targetReferenceText:
          "The old fort was built over four hundred years ago Visitors are guided through the palace in small groups",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct passive voice?",
              sentence: "The government protects this site since last year.",
              correct_answer: false,
              explanation:
                "Use passive for the site as focus: 'This site is protected by the government.'",
            },
          },
          {
            gameType: "WordMatch",
            data: {
              pairs: [
                { word: "built", match: "बनाया गया (passive)" },
                { word: "protected", match: "संरक्षित" },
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
            word: "said",
            meaningLocal: "कहा (reported)",
            exampleSentence: "The guide said the temple closed at sunset.",
          },
          {
            word: "explained",
            meaningLocal: "समझाया",
            exampleSentence: "She explained that the monument was under repair.",
          },
          {
            word: "announced",
            meaningLocal: "घोषणा की",
            exampleSentence: "They announced that the tour would start soon.",
          },
          {
            word: "according to",
            meaningLocal: "के अनुसार",
            exampleSentence: "According to the brochure, entry is free on Mondays.",
          },
        ],
        grammarPoint: "Reported speech",
        grammarExplanation:
          "When repeating what a guide or staff member said, shift tenses back: 'The guide said the gate was closed' (not 'is closed'). Use 'said', 'explained', 'announced', and 'according to' to report sightseeing updates naturally.",
        exampleSentences: [
          "The guide explained that the palace was closed for renovation.",
          "According to the sign, photography is not allowed inside.",
        ],
        speakingPrompt: "The [Person] explained that [Clause]. According to [Source], [Reported fact].",
        targetReferenceText:
          "The guide explained that the palace was closed for renovation According to the sign photography is not allowed inside",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "OddOneOut",
            data: {
              words: ["said", "explained", "announced", "explains"],
              odd: "explains",
            },
          },
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct reported speech?",
              sentence: "The guide said the museum is closed for renovation.",
              correct_answer: false,
              explanation:
                "Shift tense back: 'The guide said the museum was closed for renovation.'",
            },
          },
        ],
      },
      {
        lessonNumber: 5,
        levelTier: "8-10",
        vocabulary: [
          {
            word: "attraction",
            meaningLocal: "आकर्षण / दर्शनीय स्थल",
            exampleSentence: "The main attraction opens at nine in the morning.",
          },
          {
            word: "brochure",
            meaningLocal: "ब्रोशर / पुस्तिका",
            exampleSentence: "Pick up a brochure at the visitor centre.",
          },
          {
            word: "sightseeing",
            meaningLocal: "दर्शनीय स्थलों की सैर",
            exampleSentence: "We planned a full day of sightseeing.",
          },
          {
            word: "entrance",
            meaningLocal: "प्रवेश द्वार",
            exampleSentence: "The main entrance is on the north side.",
          },
        ],
        grammarPoint: "Combining sightseeing discussion (advanced register)",
        grammarExplanation:
          "Boss lesson: discuss getting lost at tourist attractions with two professional questions — a hypothetical about what you would do and a passive question about how tours are organised.",
        exampleSentences: [
          "If you got lost near the monument, what would you do first?",
          "How are tour groups usually guided at famous landmarks?",
        ],
        speakingPrompt:
          "Discuss getting lost with two questions: a hypothetical about being lost near a monument, and how tour groups are guided.",
        targetReferenceText:
          "If you got lost near the monument what would you do first How are tour groups usually guided at famous landmarks",
        passThresholdUI: 80,
        quizConfig: [
          {
            gameType: "TranslatePhrase",
            data: {
              phrase: "प्रसिद्ध लैंडमार्क पर टूर समूहों का मार्गदर्शन आमतौर पर कैसे किया जाता है?",
              answer: "How are tour groups usually guided at famous landmarks?",
            },
          },
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct for a sightseeing boss lesson?",
              sentence: "If I was lost near monument what you do how tour groups are guide at landmarks.",
              correct_answer: false,
              explanation:
                "Use 'If you got lost near the monument, what would you do?' and correct passive: 'How are tour groups guided at landmarks?'",
            },
          },
        ],
      },
    ],
  },
];
