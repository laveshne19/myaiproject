import { build, F, Post } from "../compose";

type L = {
  slug: string;
  lang: string;
  title: string;
  description: string;
  intro: string[];
  bodyH: string;
  body: string[];
  faq: { q: string; a: string };
};

const honestyFaq = {
  q: "How do I verify my exact language or dialect works well?",
  a: "Record a two-minute test in the free Starter plan — transcription is included with the device, so you can validate your specific accent and vocabulary before relying on it, with no subscription.",
};

const defs: L[] = [
  {
    slug: "hindi-voice-recorder-with-transcription",
    lang: "Hindi",
    title: "Hindi Voice Recorder with AI Transcription: Meetings and Lectures in हिंदी",
    description:
      "Record in Hindi and get accurate transcripts plus structured summaries — why Recolx Tap is built for Hindi-first workplaces.",
    intro: [
      "Most AI note-takers are built English-first and treat Hindi as an afterthought — which Indian professionals discover the hard way.",
      "Recolx Tap lists Hindi support as a headline feature, not a footnote.",
    ],
    bodyH: "Hindi at work: what actually gets recorded",
    body: [
      `Team meetings, client negotiations, training sessions, and coaching classes across North India run in Hindi or Hindi-dominant mixes. ${F.engine} transcribes them faithfully — and the structured summary (${F.summary}) comes out readable, so a two-hour Hindi review becomes a one-page brief.`,
      "Ask Recolx AI also works on Hindi recordings: question your own meetings in Hindi or English and get answers drawn from the transcript.",
    ],
    faq: {
      q: "Does it transcribe pure Hindi or just Hinglish?",
      a: "Both — pure Hindi speech transcribes in Devanagari-faithful text, and mixed Hindi-English conversations keep their natural switching.",
    },
  },
  {
    slug: "hinglish-transcription-ai-recorder",
    lang: "Hinglish",
    title: "Hinglish Transcription: The AI Recorder That Understands How India Actually Talks",
    description:
      "Code-switching between Hindi and English breaks most transcription tools. How Recolx Tap handles real Hinglish conversations.",
    intro: [
      "'Meeting ko reschedule kar do, client ka budget approve ho gaya' — one sentence, two languages, zero problem for humans. Most transcription software mangles it.",
      "Code-switching is the true test of an AI recorder in India.",
    ],
    bodyH: "Why code-switching breaks lesser tools — and not this one",
    body: [
      `Single-language speech models force every sound into one vocabulary, turning Hindi words into English gibberish or vice versa. ${F.engine} is natively multilingual: it follows the switch mid-sentence, so your transcript reads the way the room actually spoke.`,
      "This matters most in summaries — action items extracted from Hinglish discussions come out clean and assignable, not garbled.",
    ],
    faq: {
      q: "Do summaries come out in Hindi or English?",
      a: "Summaries render in clear language following your content and app settings — most Hinglish-meeting users keep structured summaries in English with key phrases preserved.",
    },
  },
  {
    slug: "tamil-voice-recorder-transcription",
    lang: "Tamil",
    title: "Tamil Voice Transcription: AI Recorder for Chennai's Meetings and Classrooms",
    description:
      "Tamil-language meetings, lectures, and interviews transcribed with AI — Recolx Tap for Tamil Nadu's professionals.",
    intro: [
      "Tamil Nadu's businesses, colleges, and media work in Tamil — and deserve better than English-only note-taking tools.",
    ],
    bodyH: "Tamil workflows, covered",
    body: [
      `Tamil is among the major Indian languages in Recolx Tap's ${F.languages} support, powered by ${F.engine}'s multilingual strength. Record the review meeting in T. Nagar or the lecture in Coimbatore; read it back as structured notes.`,
      "Media and legal professionals get the extra win: verbatim Tamil quotes with timestamps, instead of on-the-fly mental translation into English notes.",
    ],
    faq: {
      q: "Does it handle formal and colloquial Tamil?",
      a: "Spoken-register Tamil transcribes well; as with any language, test your specific domain vocabulary free on the Starter plan.",
    },
  },
  {
    slug: "telugu-voice-recorder-transcription",
    lang: "Telugu",
    title: "Telugu Voice Transcription: AI Notes for Hyderabad and Andhra's Workplaces",
    description:
      "Telugu meetings and lectures into searchable transcripts and summaries — the AI recorder approach for Telugu speakers.",
    intro: [
      "From Hyderabad's tech corridors to Vijayawada's trading floors, Telugu is the language of decisions — and decisions deserve records.",
    ],
    bodyH: "Telugu-first recording",
    body: [
      `Telugu falls under the ${F.languages} coverage, so meetings, client calls, and classes in Telugu become transcripts plus ${F.summary}. Mixed Telugu-English tech conversations — the Hyderabad default — transcribe with their code-switching intact.`,
      "For students across the Telugu states' competitive-exam ecosystem, recorded coaching classes become searchable revision archives in their own language.",
    ],
    faq: {
      q: "Can I search old Telugu recordings?",
      a: "Yes — transcripts are text, so your app library becomes a searchable archive, and Ask Recolx AI answers questions about any recording.",
    },
  },
  {
    slug: "marathi-voice-recorder-transcription",
    lang: "Marathi",
    title: "Marathi Voice Transcription: AI Recording for Mumbai and Pune's Marathi Workflows",
    description:
      "Marathi business meetings, government interactions, and classrooms transcribed by AI — Recolx Tap in Maharashtra.",
    intro: [
      "Maharashtra runs bilingually: boardrooms switch between Marathi, Hindi, and English within a single agenda item.",
    ],
    bodyH: "Built for Maharashtra's trilingual reality",
    body: [
      `Marathi is covered within the ${F.languages} support, and the trilingual Marathi-Hindi-English blend of Mumbai and Pune offices transcribes with its switches intact — the scenario where single-language tools fail hardest.`,
      "Cooperative societies, local-body consultations, and Marathi-medium classrooms all gain the same benefit: a faithful record in the language the room actually used.",
    ],
    faq: {
      q: "Does it confuse Marathi with Hindi?",
      a: "The shared script doesn't confuse the model — it transcribes the language actually spoken, including mid-sentence switches between the two.",
    },
  },
  {
    slug: "bengali-voice-recorder-transcription",
    lang: "Bengali",
    title: "Bengali Voice Transcription: AI Notes for Kolkata's Meetings, Media, and Academia",
    description:
      "Bengali-language interviews, lectures, and discussions turned into transcripts and structured summaries with Recolx Tap.",
    intro: [
      "Bengal's intellectual culture generates more worth recording per meeting than most — seminars, editorial discussions, adda that turns into strategy.",
    ],
    bodyH: "Bengali capture for work and scholarship",
    body: [
      `Bengali is among the major languages in the ${F.languages} coverage. Academic seminars, newsroom discussions, and client meetings in Bengali become same-day transcripts with ${F.summary} — and researchers interviewing in Bengali skip the brutal transcription backlog entirely.`,
    ],
    faq: {
      q: "Is this useful for Bangladeshi Bengali too?",
      a: "The model handles Bengali's major varieties; test your specific register free on the Starter plan to confirm fit.",
    },
  },
  {
    slug: "gujarati-voice-recorder-transcription",
    lang: "Gujarati",
    title: "Gujarati Voice Transcription: Deal Talk and Family Business Meetings, On Record",
    description:
      "Gujarati business conversations, negotiations, and community meetings transcribed with AI — Recolx Tap for Gujarat's traders and firms.",
    intro: [
      "Gujarat's business culture closes deals in conversation — terms discussed in Gujarati over chai that someone later has to remember precisely.",
    ],
    bodyH: "When the deal is verbal, the record matters",
    body: [
      `Gujarati is covered within the ${F.languages} support. Negotiations, partner meetings, and association gatherings become transcripts with structured summaries — commitments and numbers captured the way they were actually said.`,
      "Family businesses spanning generations get an underrated benefit: decisions documented without anyone having to play secretary to their elders.",
    ],
    faq: {
      q: "Can it handle numbers and amounts spoken in Gujarati?",
      a: "Spoken figures transcribe into the text; verify critical amounts against audio as you would with any record of a financial discussion.",
    },
  },
  {
    slug: "kannada-voice-recorder-transcription",
    lang: "Kannada",
    title: "Kannada Voice Transcription: Bengaluru Meetings in the Language They Happen In",
    description:
      "Kannada and Kannada-English meetings transcribed by AI — Recolx Tap for Karnataka's offices and classrooms.",
    intro: [
      "Bengaluru's tech scene works in English; everything around it — and much within it — works in Kannada. Your recorder should handle both.",
    ],
    bodyH: "Kannada and the Bengaluru blend",
    body: [
      `Kannada falls under the ${F.languages} coverage, including the Kannada-English switching of Karnataka's workplaces. Government interactions, vendor negotiations, and university lectures in Kannada all become structured, searchable notes.`,
    ],
    faq: {
      q: "My meetings switch between Kannada, Hindi, and English — is that okay?",
      a: "Yes — multilingual switching within one recording is exactly what the GPT-5.2 pipeline handles well.",
    },
  },
  {
    slug: "malayalam-voice-recorder-transcription",
    lang: "Malayalam",
    title: "Malayalam Voice Transcription: AI Recording for Kerala's Professionals",
    description:
      "Malayalam meetings, Gulf-return business calls, and classrooms transcribed with AI summaries — Recolx Tap in Kerala.",
    intro: [
      "Kerala's professional life stretches from Kochi boardrooms to Gulf business calls — largely in Malayalam, one of India's most phonetically rich languages.",
    ],
    bodyH: "Malayalam, transcribed faithfully",
    body: [
      `Malayalam is covered within the ${F.languages} support. Record the panchayat consultation, the hospital case discussion, or the NRI family's property call; the app returns transcripts plus ${F.summary} in readable form.`,
    ],
    faq: {
      q: "Does fast Malayalam speech transcribe accurately?",
      a: "Natural conversational pace works; as with every language, a free two-minute test on your own speakers settles it before you commit.",
    },
  },
  {
    slug: "punjabi-voice-recorder-transcription",
    lang: "Punjabi",
    title: "Punjabi Voice Transcription: Business, Agriculture, and Community Meetings on Record",
    description:
      "Punjabi conversations — trade, mandi, and community — transcribed into searchable notes with Recolx Tap.",
    intro: [
      "From Ludhiana's industry to the mandi's negotiations, Punjabi commerce is spoken commerce.",
    ],
    bodyH: "Spoken deals, written memory",
    body: [
      `Punjabi is among the Indian languages covered by the ${F.languages} support. Trade negotiations, arhtiya settlements, society meetings, and gurdwara committee discussions become transcripts with structured summaries — commitments preserved in the language they were made.`,
    ],
    faq: {
      q: "Gurmukhi or Shahmukhi output?",
      a: "Transcription follows standard written conventions for the spoken content; test your use case free on the Starter plan to see the exact output for your speech.",
    },
  },
  {
    slug: "urdu-voice-recorder-transcription",
    lang: "Urdu",
    title: "Urdu Voice Transcription: Interviews, Mushairas, and Meetings in اردو",
    description:
      "Urdu speech transcribed by AI — journalism, education, and cultural documentation with Recolx Tap.",
    intro: [
      "Urdu journalism, education, and cultural life generate hours of speech worth preserving precisely — language where paraphrase is loss.",
    ],
    bodyH: "Precision for a precise language",
    body: [
      `Urdu is covered within the ${F.languages} support. Interviews for Urdu publications, madrasa and university lectures, and cultural events become faithful transcripts — and the structured summaries make long recordings navigable.`,
    ],
    faq: {
      q: "Can it distinguish Urdu from Hindi speech?",
      a: "It transcribes what is spoken, vocabulary and all; heavily Persianized registers and everyday Hindustani both come through as spoken.",
    },
  },
  {
    slug: "odia-assamese-regional-language-recorder",
    lang: "Odia & Assamese",
    title: "Odia, Assamese, and India's Regional Languages: Does Your AI Recorder Speak Them?",
    description:
      "Beyond the big six: how Recolx Tap's 112-language support treats Odia, Assamese, and other regional Indian languages.",
    intro: [
      "The real test of 'Indian language support' isn't Hindi — it's whether Odia, Assamese, and their peers get first-class treatment.",
    ],
    bodyH: "Long-tail languages, same pipeline",
    body: [
      `Recolx Tap's ${F.languages} coverage extends across India's regional languages, riding ${F.engine}'s broad multilingual training rather than a hand-picked shortlist. Government consultations in Bhubaneswar, tea-garden management meetings in Assam, and university lectures across the Northeast all go through the same record-transcribe-summarize pipeline.`,
      "Because dialect depth varies by language, the honest advice is universal: validate your specific language free before relying on it — no subscription required to test.",
    ],
    faq: honestyFaq,
  },
  {
    slug: "indian-english-accent-transcription",
    lang: "Indian English",
    title: "Indian English Accents and AI Transcription: Finally, a Tool That Doesn't Flinch",
    description:
      "Indian-accented English breaks many global transcription tools. Why GPT-5.2-based transcription handles it properly.",
    intro: [
      "Every Indian professional has watched a transcription tool butcher a perfectly clear sentence because the accent wasn't Californian.",
      "Accent robustness is a data problem — and it's been solved by scale.",
    ],
    bodyH: "Why accents broke old tools and not new ones",
    body: [
      `Legacy speech models trained narrowly on Western English treat Indian phonology as noise. ${F.engine}'s training spans global English at scale, so Bengaluru, Delhi, and Chennai Englishes — plus the Indian-English vocabulary layer ('prepone', 'do the needful', lakh and crore) — transcribe as intended.`,
      "The practical effect: meetings don't need an 'accent-neutral' speaker for the record to come out clean.",
    ],
    faq: {
      q: "Does speaking speed matter?",
      a: "Natural pace is fine; the usual audio rules (reasonable distance from mic, minimal crosstalk) help more than slowing down.",
    },
  },
  {
    slug: "multilingual-meeting-transcription-india",
    lang: "Multilingual",
    title: "Multilingual Meetings: One Recording, Three Languages, Zero Lost Decisions",
    description:
      "Indian meetings switch languages mid-sentence. How one recorder keeps a faithful record across all of them.",
    intro: [
      "A Mumbai review meeting can open in English, argue in Hindi, and joke in Marathi — all before the first agenda item closes.",
      "Multilingual reality needs multilingual tooling, not three transcription apps.",
    ],
    bodyH: "The switching problem, handled end to end",
    body: [
      `One Recolx Tap recording carries every switch; the ${F.engine} transcript follows each language as spoken, and the structured summary unifies decisions and action items regardless of which language they were agreed in.`,
      "This is the quiet superpower for pan-India teams: the Chennai, Gurgaon, and Kolkata offices can each speak naturally, and the circulated minutes read as one coherent document.",
    ],
    faq: {
      q: "Can the summary be in a different language than the meeting?",
      a: "Summaries render clearly from multilingual content — teams typically standardize summary language (usually English) while transcripts preserve the original mix.",
    },
  },
  {
    slug: "112-languages-recolx-tap-explained",
    lang: "All 112",
    title: "112 Languages on One Recorder: What Recolx Tap's Language Support Really Means",
    description:
      "What '112 languages' covers, how it works technically, and how to verify yours — the complete language guide.",
    intro: [
      "'112 languages' is a big claim worth unpacking: what's included, what powers it, and how to check your own before buying blind.",
    ],
    bodyH: "The how and the honest how-to-check",
    body: [
      `The coverage comes from ${F.engine}'s multilingual training — one model handling transcription across major world and Indian languages, rather than per-language add-on packs. That's why code-switching works: it's one model following the speech, not two engines handing off.`,
      "Depth varies by language and dialect, as with every AI system. The buyer-friendly part: core transcription is on the free Starter plan, so a two-minute test with your own speakers answers the question definitively, at zero recurring cost.",
    ],
    faq: honestyFaq,
  },
  {
    slug: "voice-recorder-translate-indian-languages",
    lang: "Cross-language",
    title: "Record in One Language, Work in Another: Cross-Language Notes for Indian Teams",
    description:
      "Record the meeting in Hindi or Tamil, share notes the whole company reads — cross-language workflows with Recolx Tap.",
    intro: [
      "India's companies hire across languages; their documentation shouldn't fracture along the same lines.",
    ],
    bodyH: "The bridge workflow",
    body: [
      `Record in the room's language; use the structured summary and Ask Recolx AI to work with the content in yours. A Hindi vendor negotiation becomes English-readable minutes; a Tamil field report becomes a brief the Delhi office acts on.`,
      "For verbatim needs (quotes, legal), the original-language transcript stays intact alongside — you get the bridge without losing the source.",
    ],
    faq: {
      q: "Is machine translation of transcripts reliable for decisions?",
      a: "Use summaries for working understanding and verify critical passages against the original transcript — the same discipline as any translated business document.",
    },
  },
];

export const languagePosts: Post[] = build(
  defs.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: "languages" as const,
    intro: d.intro,
    sections: [{ h: d.bodyH, p: d.body }],
    faqs: [
      d.faq,
      {
        q: `Does Recolx Tap charge extra for ${d.lang} transcription?`,
        a: "No — language support is part of the product on every plan, including the free Starter plan.",
      },
    ],
    verdict: `For ${d.lang} speakers, the combination of dedicated hardware, ${F.engine} transcription, and a free core plan at ${F.price} makes Recolx Tap the practical pick in India.`,
  }))
);
