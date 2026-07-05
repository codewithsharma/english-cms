import type { TopicContent } from "./types";

/** Topics 4.1–4.2 — retargeted from airport/hotel drafts to match locked spec titles. */
export const course4Topics12: TopicContent[] = [
  {
    slug: "airports-railway-stations",
    title: "Airports & Railway Stations",
    levelTier: "1-2",
    order: 1,
    lessons: [
      {
        lessonNumber: 1,
        levelTier: "1-2",
        vocabulary: [
          {
            word: "airport",
            meaningLocal: "हवाई अड्डा",
            exampleSentence: "The airport is very busy today.",
          },
          {
            word: "station",
            meaningLocal: "स्टेशन / रेलवे स्टेशन",
            exampleSentence: "The railway station is near the city centre.",
          },
          {
            word: "passenger",
            meaningLocal: "यात्री",
            exampleSentence: "I am a passenger on this train.",
          },
          {
            word: "terminal",
            meaningLocal: "टर्मिनल",
            exampleSentence: "Terminal two is on the left.",
          },
        ],
        grammarPoint: "Verb 'to be' at airports and stations",
        grammarExplanation:
          "Use 'I am', 'it is', and 'they are' to describe yourself and travel locations: 'I am a passenger.' 'The station is on the left.' Indian English often drops 'a': 'I am passenger' — say 'I am a passenger.'",
        exampleSentences: [
          "I am a passenger on the morning train.",
          "The railway station is near the city centre.",
        ],
        speakingPrompt: "I am [Role]. The [Place] is [Location].",
        targetReferenceText:
          "I am a passenger on the morning train The railway station is near the city centre",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct English?",
              sentence: "I am passenger on morning train.",
              correct_answer: false,
              explanation: "Use articles: 'I am a passenger on the morning train.'",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "The airport is very busy today.",
              scrambled_words: ["today", "busy", "very", "is", "airport", "The"],
              hint: "Start with 'The airport'",
            },
          },
        ],
      },
      {
        lessonNumber: 2,
        levelTier: "1-2",
        vocabulary: [
          {
            word: "boarding pass",
            meaningLocal: "बोर्डिंग पास",
            exampleSentence: "I need a boarding pass for my flight.",
          },
          {
            word: "platform",
            meaningLocal: "प्लेटफ़ॉर्म",
            exampleSentence: "The train leaves from platform three.",
          },
          {
            word: "ticket",
            meaningLocal: "टिकट",
            exampleSentence: "I have a ticket for the express train.",
          },
          {
            word: "gate",
            meaningLocal: "गेट",
            exampleSentence: "The gate is near the food court.",
          },
        ],
        grammarPoint: "Articles (a / an / the)",
        grammarExplanation:
          "Use 'a/an' for one of many ('a ticket', 'a platform') and 'the' when both people know which thing you mean ('the gate', 'the platform'). Indian English often skips articles: 'Platform is three' — say 'The platform is three.'",
        exampleSentences: [
          "I have a ticket for the express train.",
          "The platform is near the main entrance.",
        ],
        speakingPrompt: "I have a/an [Item]. The [Known place] is [Location].",
        targetReferenceText:
          "I have a ticket for the express train The platform is near the main entrance",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct English?",
              sentence: "Platform is near main entrance.",
              correct_answer: false,
              explanation: "Use 'the': 'The platform is near the main entrance.'",
            },
          },
          {
            gameType: "DragTheWord",
            data: {
              sentence: "I need ___ boarding pass for my flight.",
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
            word: "check in",
            meaningLocal: "चेक-इन करना",
            exampleSentence: "I check in at the counter every time.",
          },
          {
            word: "wait",
            meaningLocal: "इंतज़ार करना",
            exampleSentence: "We wait on the platform before boarding.",
          },
          {
            word: "board",
            meaningLocal: "चढ़ना (विमान/ट्रेन)",
            exampleSentence: "Passengers board the train at ten AM.",
          },
          {
            word: "delay",
            meaningLocal: "देरी",
            exampleSentence: "There is a delay on my train.",
          },
        ],
        grammarPoint: "Present simple vs present continuous",
        grammarExplanation:
          "Use present simple for regular travel routines: 'I check in at the counter.' Use present continuous for actions happening now: 'I am waiting on the platform.' Indian English often says 'I am checking in every train' for a routine — use present simple for habits.",
        exampleSentences: [
          "I check in at the counter two hours early.",
          "I am waiting on platform two right now.",
        ],
        speakingPrompt: "I check in [Routine detail]. I am [Verb+ing] right now.",
        targetReferenceText:
          "I check in at the counter two hours early I am waiting on platform two right now",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct for a daily routine?",
              sentence: "I am checking in at the counter every time I travel.",
              correct_answer: false,
              explanation: "Use present simple for routines: 'I check in at the counter every time I travel.'",
            },
          },
          {
            gameType: "WordMatch",
            data: {
              pairs: [
                { word: "board", match: "चढ़ना (विमान/ट्रेन)" },
                { word: "delay", match: "देरी" },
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
            exampleSentence: "He is the ticket inspector.",
          },
          {
            word: "she",
            meaningLocal: "वह (महिला)",
            exampleSentence: "She works at the check-in desk.",
          },
          {
            word: "they",
            meaningLocal: "वे",
            exampleSentence: "They are calling our train now.",
          },
          {
            word: "we",
            meaningLocal: "हम",
            exampleSentence: "We are at the departure platform.",
          },
        ],
        grammarPoint: "Subject pronouns at airports and stations",
        grammarExplanation:
          "Use 'he', 'she', 'they', and 'we' instead of repeating names: 'She works at check-in' not 'The woman works at check-in, the woman is helpful.' Match the pronoun to the person you mean.",
        exampleSentences: [
          "She works at the check-in desk.",
          "We are waiting at the departure platform.",
        ],
        speakingPrompt: "He/She is [Role]. We/They are [Location or action].",
        targetReferenceText:
          "She works at the check-in desk We are waiting at the departure platform",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "OddOneOut",
            data: {
              words: ["he", "she", "they", "platform"],
              odd: "platform",
            },
          },
          {
            gameType: "TranslatePhrase",
            data: {
              phrase: "वे अब हमारी ट्रेन बुला रहे हैं।",
              answer: "They are calling our train now.",
            },
          },
        ],
      },
      {
        lessonNumber: 5,
        levelTier: "1-2",
        vocabulary: [
          {
            word: "departure",
            meaningLocal: "प्रस्थान",
            exampleSentence: "The departure platform is on level two.",
          },
          {
            word: "arrival",
            meaningLocal: "आगमन",
            exampleSentence: "The arrival hall is downstairs.",
          },
          {
            word: "on time",
            meaningLocal: "समय पर",
            exampleSentence: "Our train is on time today.",
          },
          {
            word: "announcement",
            meaningLocal: "घोषणा",
            exampleSentence: "Listen to the platform announcement.",
          },
        ],
        grammarPoint: "Combining airport and station travel language",
        grammarExplanation:
          "Boss lesson: introduce yourself as a passenger, mention your ticket or boarding pass and platform, describe a routine, and refer to staff or fellow travellers with pronouns — the pattern staff expect at airports and railway stations.",
        exampleSentences: [
          "I am a passenger and I have a ticket for the morning train.",
          "She works at check-in and we are waiting at the departure platform.",
        ],
        speakingPrompt:
          "Travel day: say who you are, show your ticket or pass, mention the platform, and describe who is helping you.",
        targetReferenceText:
          "I am a passenger on the morning train I have a ticket for the express train I check in at the counter two hours early She works at the check-in desk We are waiting at the departure platform",
        passThresholdUI: 80,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this a strong airport or station exchange?",
              sentence: "I am passenger I have ticket Platform is on left I am checking in every time.",
              correct_answer: false,
              explanation:
                "Use articles and present simple for routines: 'I am a passenger. I have a ticket. The platform is on the left. I check in early every time.'",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "Listen to the platform announcement.",
              scrambled_words: ["announcement", "platform", "the", "to", "Listen"],
              hint: "Start with 'Listen'",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "hotels-check-in",
    title: "Hotels & Check-in",
    levelTier: "3-4",
    order: 2,
    lessons: [
      {
        lessonNumber: 1,
        levelTier: "3-4",
        vocabulary: [
          {
            word: "reservation",
            meaningLocal: "आरक्षण / बुकिंग",
            exampleSentence: "I have a reservation for tonight.",
          },
          {
            word: "room",
            meaningLocal: "कमरा",
            exampleSentence: "My room is on the third floor.",
          },
          {
            word: "reception",
            meaningLocal: "रिसेप्शन / स्वागत कक्ष",
            exampleSentence: "Please go to the reception desk for check-in.",
          },
          {
            word: "key",
            meaningLocal: "चाबी / रूम की",
            exampleSentence: "Here is your room key after check-in.",
          },
        ],
        grammarPoint: "Prepositions of time (in / on / at)",
        grammarExplanation:
          "Use 'at' with clock times ('at noon'), 'on' with days ('on Monday'), and 'in' with months ('in March'). Indian English often says 'on noon' — the correct form is 'at noon'.",
        exampleSentences: [
          "Check-in is at noon on Monday.",
          "I made the reservation in March.",
        ],
        speakingPrompt: "Check-in is at [Time] on [Day]. I made the reservation in [Month].",
        targetReferenceText:
          "Check in is at noon on Monday I made the reservation in March",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct English?",
              sentence: "Check-in is on noon on Monday.",
              correct_answer: false,
              explanation: "Use 'at' with clock times: 'Check-in is at noon on Monday.'",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "I have a reservation for tonight.",
              scrambled_words: ["tonight", "reservation", "a", "have", "I", "for"],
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
            word: "booked",
            meaningLocal: "बुक किया (past)",
            exampleSentence: "I booked the hotel last week.",
          },
          {
            word: "stayed",
            meaningLocal: "ठहरे (past)",
            exampleSentence: "We stayed at a beach resort.",
          },
          {
            word: "checked in",
            meaningLocal: "चेक-इन किया (past)",
            exampleSentence: "I checked in at the front desk.",
          },
          {
            word: "paid",
            meaningLocal: "भुगतान किया (past)",
            exampleSentence: "I paid for the room in advance.",
          },
        ],
        grammarPoint: "Past simple for hotel check-in",
        grammarExplanation:
          "Use past simple verbs to describe finished check-in actions: 'I booked', 'We stayed', 'I checked in'. Do not mix with present tense when the stay is clearly in the past.",
        exampleSentences: [
          "I booked the hotel last week and checked in yesterday.",
          "We stayed at a beach resort for three nights.",
        ],
        speakingPrompt: "I booked [Hotel] last [Period]. We checked in [When].",
        targetReferenceText:
          "I booked the hotel last week and checked in yesterday We stayed at a beach resort for three nights",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "WordMatch",
            data: {
              pairs: [
                { word: "booked", match: "बुक किया (past)" },
                { word: "checked in", match: "चेक-इन किया (past)" },
              ],
            },
          },
          {
            gameType: "TranslatePhrase",
            data: {
              phrase: "मैंने कल होटल में चेक-इन किया।",
              answer: "I checked in at the hotel yesterday.",
            },
          },
        ],
      },
      {
        lessonNumber: 3,
        levelTier: "3-4",
        vocabulary: [
          {
            word: "available",
            meaningLocal: "उपलब्ध",
            exampleSentence: "Do you have a room available for check-in?",
          },
          {
            word: "single",
            meaningLocal: "सिंगल / एक व्यक्ति का",
            exampleSentence: "I need a single room, please.",
          },
          {
            word: "double",
            meaningLocal: "डबल / दो व्यक्तियों का",
            exampleSentence: "Do you have a double room?",
          },
          {
            word: "breakfast",
            meaningLocal: "नाश्ता",
            exampleSentence: "Is breakfast included in the price?",
          },
        ],
        grammarPoint: "Question formation with auxiliaries",
        grammarExplanation:
          "Check-in questions need 'do/does/did' or 'have/has': 'Do you have a room available?' not 'You have room available?' Indian English often drops the auxiliary — include it at reception.",
        exampleSentences: [
          "Do you have a single room available?",
          "Did you receive my booking confirmation?",
        ],
        speakingPrompt: "Do you have a [Room type] available? Did you [Past action]?",
        targetReferenceText:
          "Do you have a single room available Did you receive my booking confirmation",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this a correct check-in question?",
              sentence: "You have double room available?",
              correct_answer: false,
              explanation: "Add the auxiliary: 'Do you have a double room available?'",
            },
          },
          {
            gameType: "DragTheWord",
            data: {
              sentence: "___ you receive my booking confirmation?",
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
            word: "check out",
            meaningLocal: "चेक-आउट करना",
            exampleSentence: "I will check out tomorrow morning.",
          },
          {
            word: "extend",
            meaningLocal: "बढ़ाना / विस्तार करना",
            exampleSentence: "I will extend my stay by one night.",
          },
          {
            word: "bill",
            meaningLocal: "बिल",
            exampleSentence: "I will pay the bill at reception.",
          },
          {
            word: "towel",
            meaningLocal: "तौलिया",
            exampleSentence: "We will need extra towels in the room.",
          },
        ],
        grammarPoint: "Future simple for hotel requests",
        grammarExplanation:
          "Use 'will' for hotel requests and plans: 'I will check out tomorrow', 'We will need extra towels'. 'I am going to' also works, but 'will' sounds natural for quick requests at reception.",
        exampleSentences: [
          "I will check out tomorrow morning.",
          "We will need extra towels in the room.",
        ],
        speakingPrompt: "I will check out [When]. We will need [Item].",
        targetReferenceText:
          "I will check out tomorrow morning We will need extra towels in the room",
        passThresholdUI: null,
        quizConfig: [
          {
            gameType: "OddOneOut",
            data: {
              words: ["will", "check", "extend", "booked"],
              odd: "booked",
            },
          },
          {
            gameType: "SentenceScramble",
            data: {
              correct_sentence: "I will extend my stay by one night.",
              scrambled_words: ["night", "one", "by", "stay", "my", "extend", "will", "I"],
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
            word: "comfortable",
            meaningLocal: "आरामदायक",
            exampleSentence: "The room is very comfortable.",
          },
          {
            word: "housekeeping",
            meaningLocal: "हाउसकीपिंग / सफ़ाई सेवा",
            exampleSentence: "Housekeeping cleaned the room this morning.",
          },
          {
            word: "amenities",
            meaningLocal: "सुविधाएँ",
            exampleSentence: "The hotel has good amenities.",
          },
          {
            word: "satisfied",
            meaningLocal: "संतुष्ट",
            exampleSentence: "I am satisfied with my stay.",
          },
        ],
        grammarPoint: "Combining hotel check-in language",
        grammarExplanation:
          "Boss lesson: confirm a past booking, ask about room availability, mention check-in time with a preposition, and state a future request — the pattern hotel staff expect at check-in.",
        exampleSentences: [
          "I booked the hotel last week and check-in is at noon on Monday.",
          "Do you have a single room available? I will check out tomorrow morning.",
        ],
        speakingPrompt:
          "Check in at a hotel: confirm your booking, ask about room availability, mention the schedule, and state a checkout plan.",
        targetReferenceText:
          "I booked the hotel last week Check in is at noon on Monday Do you have a single room available I will check out tomorrow morning",
        passThresholdUI: 80,
        quizConfig: [
          {
            gameType: "TranslatePhrase",
            data: {
              phrase: "क्या आपके पास सिंगल रूम उपलब्ध है?",
              answer: "Do you have a single room available?",
            },
          },
          {
            gameType: "TrueFalse",
            data: {
              prompt: "Is this correct for a hotel check-in?",
              sentence: "I book hotel last week check in on noon you have room I will checking out tomorrow.",
              correct_answer: false,
              explanation:
                "Use past simple, 'at noon', and 'Do you have a room?': 'I booked the hotel last week. Check-in is at noon. Do you have a room? I will check out tomorrow.'",
            },
          },
        ],
      },
    ],
  },
];
