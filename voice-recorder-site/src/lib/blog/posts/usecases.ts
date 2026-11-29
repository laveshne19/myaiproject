import { build, F, Post } from "../compose";

type U = {
  slug: string;
  title: string;
  description: string;
  intro: string[];
  h1: string;
  p1: string[];
  h2: string;
  p2: string[];
  faqs: { q: string; a: string }[];
  verdict: string;
};

const defs: U[] = [
  {
    slug: "how-to-record-meetings-with-ai-summary",
    title: "How to Record Meetings and Get AI Summaries Automatically (2026 Guide)",
    description:
      "The complete workflow: record any meeting, get a transcript, and receive structured minutes with action items — no typing.",
    intro: [
      "The modern meeting workflow has three steps: press record, have the meeting, read the summary. Everything else is legacy.",
    ],
    h1: "The workflow, end to end",
    p1: [
      `Place the recorder on the table, announce it, and record. Afterwards, the Recolx app transcribes with ${F.engine} and structures the session into ${F.summary}. Circulate the summary as minutes; keep the transcript as the source of truth for disputes.`,
    ],
    h2: "Three habits that make it stick",
    p2: [
      "Name recordings by meeting ('Vendor review — 12 Jan') for a searchable archive. Read the to-do list aloud in the last two minutes — the AI captures the final, agreed version. And standardize: when every meeting produces the same three-part summary, teams learn to scan it in thirty seconds.",
    ],
    faqs: [
      { q: "Do I need the internet during the meeting?", a: "No — recording is offline on the device; transcription happens when the app syncs." },
      { q: "How long can one meeting recording be?", a: `The ${F.battery} handles full-day sessions; multi-hour single recordings transcribe fine.` },
    ],
    verdict: "Minutes without a minute-taker is a solved problem — the only step left is pressing record.",
  },
  {
    slug: "how-to-record-lectures-and-study-smarter",
    title: "How to Record Lectures and Study Smarter: The AI-Notes Method",
    description:
      "A practical system for recording classes, generating structured notes, and revising with AI — for school, college, and coaching.",
    intro: [
      "Recording lectures is easy; studying from recordings is the part nobody cracks — until the notes write themselves.",
    ],
    h1: "Capture without guilt",
    p1: [
      "Ask permission once at term start, place the device visibly, and stop splitting attention between listening and scribbling. Your job in class becomes understanding; the record handles remembering.",
    ],
    h2: "The revision loop that works",
    p2: [
      `Same evening: skim the structured summary (five minutes), mark what confused you. Before exams: interrogate the archive with Ask Recolx AI — 'every example given for X', 'what did ma'am say is important for the exam'. The archive compounds; cramming becomes retrieval.`,
    ],
    faqs: [
      { q: "Should I still take any notes in class?", a: "Yes — jot thoughts and questions, not dictation. The recorder frees you to note your thinking instead of the professor's words." },
      { q: "What about problem-solving-heavy subjects?", a: "Record the explanation and photograph the board — the verbal reasoning behind each step is exactly what recordings preserve and notes miss." },
    ],
    verdict: "Attend fully, revise from summaries, interrogate before exams — the method is three habits and one device.",
  },
  {
    slug: "how-to-record-interviews-journalism-research",
    title: "How to Record Interviews Properly: A Field Guide for Journalists and Researchers",
    description:
      "Consent, mic placement, backup discipline, and AI transcription — the professional interview-recording playbook.",
    intro: [
      "An interview exists once. The playbook below is how professionals make sure it exists twice.",
    ],
    h1: "Before and during: the capture discipline",
    p1: [
      "Get consent on the record ('I'm recording — okay?' captured in the recording itself). Place the device closer to the subject than to you. For critical interviews, run your phone as a second recorder — redundancy is professionalism, not paranoia.",
    ],
    h2: "After: from audio to usable material",
    p2: [
      `Transcribe immediately while context is fresh; the structured summary surfaces key claims to chase, while the transcript's exact phrasing protects your quotes. In ${F.languages}, multilingual subjects can answer in their most comfortable language — often where the best material lives.`,
    ],
    faqs: [
      { q: "Is consent legally required to record an interview in India?", a: "As a party to the conversation you're generally permitted to record, but on-record consent is both ethical practice and self-protection — make it the habit." },
      { q: "How do I quote accurately from AI transcripts?", a: "Treat the transcript as your index and verify publishable quotes against the audio — seconds of checking per quote, with timestamps to guide you." },
    ],
    verdict: "Consent on tape, mic near the subject, transcript same day — the rest is just good journalism.",
  },
  {
    slug: "record-client-calls-and-phone-conversations",
    title: "Recording Client Calls in India: Etiquette, Legality, and the Speakerphone Setup",
    description:
      "How professionals record client phone calls transparently — the etiquette, the Indian legal picture, and the practical setup.",
    intro: [
      "Client calls carry commitments. Recording them — openly — is how service professionals protect both sides.",
    ],
    h1: "The legal and etiquette picture",
    p1: [
      "In India, a participant recording their own calls is generally permissible; secret recording of others' calls is not your lane. The professional standard is disclosure: 'I'm recording this so I capture your requirements exactly.' Clients hear diligence.",
    ],
    h2: "The setup that works",
    p2: [
      `Speakerphone plus the recorder on the desk captures both sides cleanly; afterwards the call becomes ${F.summary} — requirements, commitments, and deadlines separated and assignable. For recurring clients, the per-client archive becomes relationship memory.`,
    ],
    faqs: [
      { q: "Why not use a call-recording app?", a: "Phone OS restrictions have gutted call-recording apps, and they capture nothing from in-person follow-ups. One hardware workflow covers calls and meetings alike." },
      { q: "Should the disclosure be in the recording?", a: "Yes — open the call with it so consent is itself on record." },
    ],
    verdict: "Disclose, speakerphone, summarize — commitments stop being arguable.",
  },
  {
    slug: "minutes-of-meeting-automation-india",
    title: "Minutes of Meeting, Automated: From Two Hours of Talk to One Page of Minutes",
    description:
      "How Indian organizations automate MoM drafting with an AI recorder — format, circulation, and compliance habits.",
    intro: [
      "Minutes are the most-demanded, least-loved document in Indian office life — mandatory in societies, boards, and committees, and perpetually late everywhere.",
    ],
    h1: "From recording to circulated MoM",
    p1: [
      `Record the meeting; the structured output (${F.summary}) maps directly onto MoM conventions — decisions as resolutions, to-dos as action-taken items with owners. Five minutes of editing replaces an hour of drafting, and circulation happens the same day.`,
    ],
    h2: "For bodies with compliance needs",
    p2: [
      "Societies, trusts, and committees that must maintain minutes gain an audit-friendly habit: the recording backs the minutes, and disputes about 'what was resolved' end with a timestamp instead of an argument.",
    ],
    faqs: [
      { q: "Can AI minutes be the official record?", a: "The circulated, approved document remains the official minutes — the AI draft just writes it. Approval processes stay unchanged." },
      { q: "What about attendees who object to recording?", a: "Announce at meeting start per your body's rules; most bodies adopt it as standing practice in the first month." },
    ],
    verdict: "The MoM backlog is a solved problem costing one visible device per meeting room.",
  },
  {
    slug: "voice-notes-to-task-list-productivity",
    title: "Voice Notes → Task List: The Fastest Capture System for Busy Professionals",
    description:
      "Speak your thoughts for two minutes, receive a structured to-do list — the voice-first productivity loop.",
    intro: [
      "Every productivity system dies at capture. Typing is friction; voice is free — if something turns the rambling into structure.",
    ],
    h1: "The two-minute brain-dump",
    p1: [
      `Walk out of any meeting or end any day with a spoken dump — unfiltered, unordered. The app returns it as ${F.summary}: the to-do list extracted and ordered, the ideas filed under suggestions. Your rambling becomes your system's inbox.`,
    ],
    h2: "Why this beats typing into apps",
    p2: [
      "Speaking is 3–5x faster than typing and survives contexts where typing can't — driving, walking, between meetings. The structured output means zero post-processing: capture cost approaches nothing, which is the only way capture habits survive.",
    ],
    faqs: [
      { q: "How is this different from a phone voice memo?", a: "Memos store audio you'll never replay; this returns text and structure you'll actually use — plus it doesn't eat your phone battery or get interrupted by calls." },
      { q: "Can I dump in Hinglish?", a: "Yes — speak naturally in any mix; structure comes out clean." },
    ],
    verdict: "Make capture cheaper than forgetting, and the rest of your productivity system finally works.",
  },
  {
    slug: "record-training-sessions-corporate-learning",
    title: "Recording Training Sessions: Turn Every Workshop into Reusable Learning Material",
    description:
      "Corporate trainings and workshops captured once, reused forever — the L&D case for AI recording.",
    intro: [
      "Companies pay trainers lakhs for sessions that evaporate by Friday. Recording converts a one-time event into a permanent asset.",
    ],
    h1: "The L&D asset pipeline",
    p1: [
      `Record the workshop; the transcript becomes the searchable reference, and the structured summary becomes the recap handout — ${F.summary} maps neatly onto 'key takeaways, action commitments, further reading'. New joiners get the archive instead of a secondhand retelling.`,
    ],
    h2: "Trainer feedback, too",
    p2: [
      "Trainers reviewing their own transcripts see exactly where questions clustered and explanations ran long — cheap, honest instructional feedback that slide-level reviews never surface.",
    ],
    faqs: [
      { q: "Do we need trainer permission to record?", a: "Yes — agree it in the engagement terms; most trainers accept internal-use recording, and many offer it as standard." },
      { q: "How do employees access past sessions?", a: "Export transcripts and summaries to your knowledge base or LMS — they're text, so they slot into any system." },
    ],
    verdict: "One device turns your training spend from an event budget into a library budget.",
  },
  {
    slug: "record-webinars-online-classes",
    title: "Recording Webinars and Online Classes: The Table-Side Setup That Just Works",
    description:
      "Capture online sessions without screen-recording hassles — speaker audio, AI notes, and a searchable archive.",
    intro: [
      "Screen recordings of webinars produce gigabytes nobody rewatches. What you actually want is the content — as notes.",
    ],
    h1: "The pragmatic setup",
    p1: [
      `Play the session on speakers with the recorder table-side; afterwards, the ${F.engine} pipeline produces the transcript and structured notes. No screen-capture software, no storage bloat, no platform permissions — and it works identically across Zoom, Meet, Teams, and YouTube lives.`,
    ],
    h2: "Archive what you attend",
    p2: [
      "Serial webinar attenders (certifications, upskilling, investor calls) build a searchable knowledge base automatically — and Ask Recolx AI retrieves 'what did the speaker say about X' across months of sessions.",
    ],
    faqs: [
      { q: "Is recording a webinar allowed?", a: "For personal note-taking of sessions you legitimately attend, it mirrors taking notes; respect any explicit no-recording terms and never redistribute content." },
      { q: "Does speaker-audio quality suffice?", a: "Clear speaker playback at reasonable volume transcribes well — a quiet room matters more than fancy speakers." },
    ],
    verdict: "Notes beat recordings of recordings — capture the content, skip the gigabytes.",
  },
  {
    slug: "record-site-visits-field-inspections",
    title: "Site Visits and Field Inspections: Dictate Now, Report Automatically",
    description:
      "Engineers, auditors, and inspectors: speak observations on-site and receive structured reports — the dictation workflow.",
    intro: [
      "Field observations die between the site and the desk. The fix is dictation at the point of observation.",
    ],
    h1: "The walking-dictation habit",
    p1: [
      `Narrate as you inspect — 'third floor, east wing, hairline crack along beam B7, moisture staining below' — and the structured summary organizes observations, severity, and follow-ups into report-ready form. ${F.battery} outlasts multi-site days.`,
    ],
    h2: "Why dictation beats forms and photos alone",
    p2: [
      "Photos show; they don't explain. Checklists constrain observation to what someone anticipated. Free dictation captures the anomaly no form predicted — the thing inspections exist to find — and the AI structures it afterwards.",
    ],
    faqs: [
      { q: "Noisy sites — will dictation transcribe?", a: "Speak close to the device; near-mouth dictation cuts through typical site noise far better than ambient recording." },
      { q: "Can reports follow our template?", a: "Export the structured text and paste into your report format — the content arrives organized; your template provides the shell." },
    ],
    verdict: "Observation-to-report time collapses from evenings to minutes — per site, every site.",
  },
  {
    slug: "record-focus-groups-user-research",
    title: "Focus Groups and User Research: Capture Every Voice, Quote Every Insight",
    description:
      "Moderating while note-taking ruins both. The recording-first method for focus groups and user research in India.",
    intro: [
      "A moderator taking notes is a moderator missing follow-ups. Research capture belongs to the machine.",
    ],
    h1: "Run the room, not the notepad",
    p1: [
      `Record the session and moderate with full attention; the transcript preserves who-said-what texture while the summary structures themes and standout moments. Multilingual groups — common in Indian research — transcribe across their ${F.languages} switching.`,
    ],
    h2: "From session to insight deck",
    p2: [
      "Real verbatims make research credible: decks quoting participants' exact words land harder than paraphrase. Ask Recolx AI accelerates synthesis across sessions — 'every mention of price hesitation across all six groups' in one query.",
    ],
    faqs: [
      { q: "How is participant consent handled?", a: "Standard research practice: consent forms plus a verbal on-record confirmation at session start." },
      { q: "Does crosstalk ruin the transcript?", a: "Moderated turn-taking transcribes well; the moderator's usual job of managing overtalk helps the record as much as the room." },
    ],
    verdict: "Better moderation and better evidence from the same ninety minutes — recording-first is simply correct method.",
  },
  {
    slug: "record-brainstorming-sessions-ideas",
    title: "Recording Brainstorms: Kill the Whiteboard Photo, Keep Every Idea",
    description:
      "Brainstorms produce ideas faster than anyone can write. Record the room and let AI do the harvesting.",
    intro: [
      "The best idea in most brainstorms was said, half-heard, and lost while someone transcribed the previous one onto a sticky note.",
    ],
    h1: "Harvest at the speed of talk",
    p1: [
      `Record the session; afterwards the summary separates the harvest — ideas under suggestions, agreed experiments under to-dos, emerging direction under the conclusion. The whiteboard photo becomes optional; the verbal reasoning behind each idea is the part worth keeping anyway.`,
    ],
    h2: "The second pass that multiplies value",
    p2: [
      "A day later, interrogate the session: 'list every idea we generated about onboarding, including half-formed ones'. Recovered half-ideas are brainstorm gold — the ones group energy steamrolled past.",
    ],
    faqs: [
      { q: "Does recording inhibit wild ideas?", a: "Teams acclimate within a session or two — and knowing ideas won't be lost typically loosens contribution, not tightens it." },
      { q: "How do we action the output?", a: "The to-do section is your experiment backlog; pipe it into your tracker and assign owners in the same meeting's last five minutes." },
    ],
    verdict: "Run faster brainstorms with zero scribes and a complete harvest — the recording does the remembering.",
  },
  {
    slug: "daily-standup-notes-automation",
    title: "Standups That Document Themselves: Async-Ready Notes from Daily Syncs",
    description:
      "Ten minutes of standup, zero minutes of status-writing — automating daily sync documentation.",
    intro: [
      "Standups exist to surface blockers, then teams re-type the same updates into Slack. Automate the second half.",
    ],
    h1: "The self-documenting sync",
    p1: [
      `Record the standup; the summary lands as today's status — updates condensed, blockers flagged under to-dos with owners. Post it to the channel and absent teammates are caught up without a single status message typed.`,
    ],
    h2: "The compounding archive",
    p2: [
      "Thirty days of standup summaries answer questions no memory can: when a blocker first appeared, how long a task actually took, what was promised before the sprint review. Retrospectives stop relying on vibes.",
    ],
    faqs: [
      { q: "Isn't this overkill for a 10-minute meeting?", a: "The overhead is pressing record once — against five people × daily status-typing, it pays back the first morning." },
      { q: "Remote-hybrid standups?", a: "Speakerphone the call with the device table-side — one archive across in-room and dialed-in days." },
    ],
    verdict: "The cheapest documentation habit in software: one button, every morning.",
  },
  {
    slug: "record-panchayat-society-meetings",
    title: "Society AGMs and Local-Body Meetings: A Clean Record Everyone Can Trust",
    description:
      "Housing society AGMs, RWA meetings, and local consultations — transparent recording and automatic minutes.",
    intro: [
      "Nowhere are minutes more contested than society AGMs — decisions about everyone's money, recorded by whoever volunteered.",
    ],
    h1: "Neutral memory for contentious rooms",
    p1: [
      `A visible recorder, announced at meeting start, gives the body a neutral record: the ${F.summary} output drafts the minutes, and the audio settles 'that's not what was resolved' disputes with timestamps instead of tempers.`,
    ],
    h2: "Multilingual by default",
    p2: [
      `Indian society meetings run in whatever mix the room speaks — Hindi, English, and the local language in one agenda item. The ${F.languages} support keeps the record faithful to all of it.`,
    ],
    faqs: [
      { q: "Can members object to recording?", a: "Adopt it by resolution once — most bodies welcome a practice that protects office-bearers and members alike." },
      { q: "Who keeps the recordings?", a: "The secretary's device and account, governed by the same rules as the minute book." },
    ],
    verdict: "For bodies that argue about minutes, the recorder is cheaper than one disputed AGM.",
  },
  {
    slug: "sermon-speech-event-recording",
    title: "Speeches, Sermons, and Events: Preserve the Spoken Word, Share the Essence",
    description:
      "Public talks, religious discourses, and community events — recording and AI-summarizing the spoken word.",
    intro: [
      "India's oral culture — discourses, kathas, speeches, storytelling — deserves preservation beyond shaky phone videos.",
    ],
    h1: "Capture and keep",
    p1: [
      `Table-side recording with ${F.battery} covers full-day events; transcripts preserve the words, and summaries give attendees the essence to revisit and share. For organizations, the archive becomes institutional memory of every address and discourse.`,
    ],
    h2: "Respectful sharing",
    p2: [
      "Share summaries with attendees who missed sessions; keep full recordings per the speaker's wishes. The transcript also enables translation and publication workflows that raw audio never supports.",
    ],
    faqs: [
      { q: "Is speaker permission needed?", a: "Yes for public distribution; for organizational archives, agree the policy with speakers in advance." },
      { q: "Does it handle Sanskrit-laden or classical registers?", a: "Mixed classical-modern registers transcribe serviceably; verify specialized liturgical content with a free test first." },
    ],
    verdict: "The spoken word is the oldest medium and the worst archived — one device fixes the second part.",
  },
  {
    slug: "record-negotiations-vendor-meetings",
    title: "Vendor Negotiations on Record: Terms Remembered Exactly as Agreed",
    description:
      "Procurement and vendor meetings where numbers matter — transparent recording as negotiation hygiene.",
    intro: [
      "Negotiations compress dozens of numbers and conditions into an hour of talk. The side with the better record holds the better position.",
    ],
    h1: "Negotiation hygiene",
    p1: [
      `Openly recorded negotiations (announced — transparency is the point) produce summaries where quoted prices, volume commitments, and conditions land in the to-do and conclusion sections ready for the PO. 'As discussed' emails write themselves, accurately.`,
    ],
    h2: "The dispute that never happens",
    p2: [
      "Most vendor disputes are memory disputes. A shared, timestamped record converts 'you said' into 'at 14:32 we agreed' — which is why experienced negotiators on both sides come to prefer it.",
    ],
    faqs: [
      { q: "Will vendors object to recording?", a: "Announced as mutual protection ('so both sides have the same record'), objection is rare — and itself informative." },
      { q: "Can the summary go straight into the contract?", a: "It drafts the commercial terms sheet; legal language remains your lawyer's job." },
    ],
    verdict: "In rooms where numbers change hands, the recorder is the cheapest negotiator at the table.",
  },
  {
    slug: "personal-journal-voice-diary-ai",
    title: "The Voice Journal: Daily Reflection Without the Blank Page",
    description:
      "Spoken journaling with AI structure — the five-minute daily practice that actually survives busy weeks.",
    intro: [
      "Written journaling fails at the blank page; voice journaling fails at the replay. AI structure fixes both.",
    ],
    h1: "Five spoken minutes",
    p1: [
      `Talk through your day — unstructured, honest, in any language mix. The structured output gives each entry a readable shape: the conclusion reads like a diary entry, to-dos surface tomorrow's intentions, suggestions catch your own half-noticed patterns.`,
    ],
    h2: "The archive as self-knowledge",
    p2: [
      "Months in, the searchable archive becomes the real payoff: what you actually said about the job in March, the recurring worry you only notice in aggregate. Ask the AI across your own entries — a mirror with memory.",
    ],
    faqs: [
      { q: "Is a dedicated device better than a phone for this?", a: "The device's single purpose is the feature: no notifications mid-reflection, and your journal doesn't live beside your distractions." },
      { q: "Is journaling content private?", a: "Recordings sit in your device and account under your control, deletable at will — treat the archive like any diary." },
    ],
    verdict: "The journaling habit that survives is the one that costs five spoken minutes — this one does.",
  },
];

export const useCasePosts: Post[] = build(
  defs.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: "use-cases" as const,
    intro: d.intro,
    sections: [
      { h: d.h1, p: d.p1 },
      { h: d.h2, p: d.p2 },
    ],
    faqs: d.faqs,
    verdict: d.verdict,
  }))
);
