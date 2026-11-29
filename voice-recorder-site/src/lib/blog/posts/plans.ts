import { build, F, Post } from "../compose";

type PL = {
  slug: string;
  title: string;
  description: string;
  category?: "plans-pricing" | "how-to";
  competitorNote?: boolean;
  intro: string[];
  h1: string;
  p1: string[];
  h2: string;
  p2: string[];
  faqs: { q: string; a: string }[];
  verdict: string;
};

const planDefs: PL[] = [
  {
    slug: "recolx-plans-explained-starter-pro-unlimited",
    title: "Recolx Plans Explained: Starter (Free), Pro, and Unlimited — Which Do You Need?",
    description:
      "The complete guide to Recolx Tap's three plans — what each includes, who needs which, and how to decide in two minutes.",
    intro: [
      "Three plans, one honest principle: the device you bought should work fully without paying again. Here's exactly where each tier begins and ends.",
    ],
    h1: "The three tiers, plainly",
    p1: [
      `Starter (free, included with the device): ${F.engine} transcription, structured summaries, Ask Recolx AI, and all ${F.templates}, with a standard monthly usage limit — the complete workflow for typical loads. Pro (${F.pro}): higher monthly limits, custom vocabulary, priority processing. Unlimited (${F.unlimited}): no monthly ceiling, multi-device sync, priority support.`,
    ],
    h2: "The two-minute decision",
    p2: [
      "Start on Starter — everyone should. Upgrade to Pro only when you hit the monthly limit twice in a row (daily multi-hour recorders do; weekly-meeting users usually don't). Unlimited is for transcription-as-livelihood: researchers mid-fieldwork, journalists in heavy seasons, teams sharing one archive.",
      "Plans flex monthly — upgrade for exam season or a research sprint, drop back after. The device never stops working at any tier.",
    ],
    faqs: [
      { q: "Is Starter a trial that expires?", a: "No — Starter is permanent. It's the product's core, not a conversion timer." },
      { q: "Do annual plans save much?", a: "Pro annual (₹6,899) saves ~₹9,900 vs twelve monthly payments; Unlimited annual (₹17,399) saves similarly — worth it once you know you're a steady heavy user." },
    ],
    verdict: "Buy the device, live on Starter, and let your actual usage — not anxiety — trigger any upgrade.",
  },
  {
    slug: "recolx-free-plan-what-included",
    title: "What's Actually Free with Recolx Tap? The Starter Plan, Itemized",
    description:
      "No-asterisk breakdown of the free Starter plan — every included feature, the real limits, and what never gets paywalled.",
    intro: [
      "'Free plan' usually means 'demo'. This one doesn't, and the difference deserves an itemized receipt.",
    ],
    h1: "The itemized free tier",
    p1: [
      `Included with the ${F.price} device, forever: ${F.engine} transcription in ${F.languages}; structured summaries (${F.summary}) on every recording; Ask Recolx AI over your archive; all ${F.templates}; and the app's library, search, and export. The one boundary: a standard monthly usage allowance sized for typical professional and student loads.`,
    ],
    h2: "What hitting the limit looks like",
    p2: [
      "Nothing breaks: recordings keep capturing on the device; processing resumes with next month's allowance or an upgrade — your choice, made calmly. No locked archives, no features held hostage, no dark patterns at the ceiling.",
    ],
    faqs: [
      { q: "Why give the core away free?", a: "Because the device sale is the business — the free tier is why the hardware is worth buying, which aligns the company with your usage instead of your anxiety." },
      { q: "Will Starter shrink later?", a: "Starter is the published, permanent baseline of the product — core transcription and summaries are not future-paywall material." },
    ],
    verdict: "Read any competitor's free tier next to this itemization — the asterisk count is the review.",
  },
  {
    slug: "is-recolx-pro-plan-worth-it",
    title: "Is Recolx Pro Worth ₹1,399/Month? The Usage Math That Answers It",
    description:
      "A usage-based framework for the Pro upgrade decision — who genuinely needs it and who's buying peace of mind they already own.",
    intro: [
      "The honest answer to 'should I upgrade?' is a number, not a feeling. Here's how to find yours.",
    ],
    h1: "The trigger test",
    p1: [
      "Upgrade when you hit Starter's monthly limit two months running — not before. One heavy month is a season; two is a pattern. Pro's higher ceiling plus custom vocabulary (your industry's recurring terms, transcribed right every time) and priority processing serve exactly that pattern.",
    ],
    h2: "Pro's real constituency",
    p2: [
      `Daily recorders: consultants in discovery, journalists on beats, managers with wall-to-wall meetings, students in intensive coaching. For them ${F.pro} buys ceiling-free months — and still runs ~30% under Plaud's ₹1,999/month equivalent. Everyone else is pre-paying for a limit they haven't met.`,
    ],
    faqs: [
      { q: "Can I upgrade for one month only?", a: "Yes — monthly billing flexes with exam seasons and project sprints; annual (₹6,899) suits confirmed steady loads." },
      { q: "What's custom vocabulary worth?", a: "For jargon-dense fields (medicine, law, engineering), it converts the last few percent of errors on exactly the words that matter most." },
    ],
    verdict: "Two limit-hits in a row: upgrade without guilt. Zero so far: Starter is already your plan.",
  },
  {
    slug: "recolx-unlimited-plan-power-users",
    title: "Recolx Unlimited at ₹2,099/Month: Built for Transcription-as-Livelihood",
    description:
      "Who the Unlimited tier actually serves — researchers, media teams, and archive-heavy professionals — and its math vs alternatives.",
    intro: [
      "Most buyers never need Unlimited — and the ones who do, need it badly. This is for the second group.",
    ],
    h1: "The Unlimited constituency",
    p1: [
      "PhD fieldwork seasons (thirty hours of interviews a month), newsrooms sharing a device pool, documentation-heavy practices, and multi-device professionals syncing one archive across kit. The common thread: transcription volume is the work, not an accessory to it.",
    ],
    h2: "The math at volume",
    p2: [
      `${F.unlimited} against alternatives at volume: agency transcription of thirty audio-hours runs ₹1 lakh+; Plaud's equivalent tier lists at ${F.plaudUnlimited} — ₹900/month more for the same ceiling-free promise. Annual (₹17,399) drops the effective monthly further for sustained seasons.`,
    ],
    faqs: [
      { q: "Does Unlimited change transcription quality?", a: "No — every tier runs the same GPT-5.2 pipeline. Tiers price volume and conveniences, never accuracy." },
      { q: "Can a small team share one Unlimited account?", a: "Multi-device sync is built for exactly that pattern — one archive, several devices, one bill." },
    ],
    verdict: "If transcription volume is your production line, Unlimited is the industrial rate — priced 30% under the import alternative.",
  },
  {
    slug: "annual-vs-monthly-plans-recolx",
    title: "Annual vs Monthly: The Right Way to Buy AI Recorder Plans",
    description:
      "When to pay monthly, when annual wins, and the usage-certainty rule that decides it.",
    intro: [
      "Annual discounts reward certainty and punish optimism. The trick is knowing which one you're paying with.",
    ],
    h1: "The certainty rule",
    p1: [
      `Pay monthly while discovering your usage; go annual once three consecutive months prove the pattern. Pro annual at ₹6,899 beats twelve months of ₹1,399 by ₹9,889 — but only if you'd genuinely have paid all twelve. Unlimited annual (₹17,399 vs ₹25,188 monthly-for-a-year) follows the same logic at higher stakes.`,
    ],
    h2: "The seasonal alternative",
    p2: [
      "Students and project-based professionals often beat both options with seasonal monthly: Pro during exam months or fieldwork sprints, Starter between. Flexibility is a discount too — one the annual price can't match for spiky usage.",
    ],
    faqs: [
      { q: "What's the safest default?", a: "Device + Starter (₹0/month), then monthly Pro at your first real limit-hit, then annual after three steady months. Each step is evidence-based." },
      { q: "Do annual prices lock against increases?", a: "Your annual rate is fixed for its term — one more argument for annual once usage is proven." },
    ],
    verdict: "Monthly buys information; annual buys the discount. Buy them in that order.",
  },
  {
    slug: "hidden-costs-ai-recorders-tco",
    title: "The Hidden Costs of AI Recorders: A Total-Cost-of-Ownership Checklist",
    description:
      "Subscriptions, accessories, upgrade traps — the TCO checklist that exposes what recorder listings hide.",
    competitorNote: true,
    intro: [
      "Recorder listings advertise the sticker; ownership bills the rest. Here's the full checklist nobody prints.",
    ],
    h1: "The six hidden lines",
    p1: [
      "1) Mandatory-in-practice subscriptions (core features trial-gated); 2) per-minute overage pricing; 3) export paywalls (your own transcripts, ransomed); 4) accessory dependencies; 5) dollar-billed plans with exchange-rate drift; 6) the replacement cycle when 'AI' turns out to be a bundled app that sunsets.",
      "Run any listing against these six and the real price emerges — often double the sticker by year two.",
    ],
    h2: "The Recolx TCO, in the open",
    p2: [
      `Device ${F.price} (GST included). Year-one-through-five on Starter: ₹0. Optional Pro ${F.pro} or Unlimited ${F.unlimited}, rupee-billed, cancel anytime back to a working free tier. Exports free, archive yours. That's the entire cost surface — printable on one line.`,
    ],
    faqs: [
      { q: "What's the most common hidden cost in this category?", a: "Trial-gated transcription — hardware that's functionally a subscription's down payment. Always ask what works in month 13 at ₹0." },
      { q: "How do I compare TCO across brands quickly?", a: "Price three years at your realistic tier for each option, device included. Rankings rarely survive that one calculation." },
    ],
    verdict: "The sticker is marketing; the three-year line is the price. Insist on seeing it.",
  },
  {
    slug: "no-subscription-voice-recorder-truth",
    title: "'No Subscription Required': What That Claim Must Mean to Be True",
    description:
      "The no-subscription claim audited — what Recolx Tap's version includes, and the questions that expose weaker versions elsewhere.",
    competitorNote: true,
    intro: [
      "'No subscription required' has become the category's most abused phrase. Here's the audit standard it should meet.",
    ],
    h1: "The audit standard",
    p1: [
      "The claim is true only if, at ₹0/month, forever: recording works, transcription works, summaries generate, your archive stays accessible, and exports function. Miss any one and 'no subscription required' means 'no subscription required to own a paperweight'.",
    ],
    h2: "Recolx against the standard",
    p2: [
      `All five hold on Starter: ${F.engine} transcription, ${F.summary} summaries, Ask Recolx AI, open archive, free export — bounded by a usage allowance, not a feature wall. Paid tiers add volume and conveniences; they never hold the core hostage. That's the version of the claim worth printing.`,
    ],
    faqs: [
      { q: "How do I test a brand's claim before buying?", a: "Find their published free-tier terms and run the five-point audit; vagueness about month-13 behavior is itself the answer." },
      { q: "Why do usage limits not break the claim?", a: "A sized allowance on a permanent free tier is capacity pricing; a feature wall is hostage pricing. The difference is whether the product still does its job at ₹0." },
    ],
    verdict: "Demand the five-point version of 'no subscription' — accept no asterisks in its place.",
  },
];

const howtoDefs: PL[] = [
  {
    slug: "recolx-tap-setup-guide",
    title: "Recolx Tap Setup Guide: Unboxing to First Summary in Ten Minutes",
    description:
      "The complete first-run guide — pairing, app setup, first recording, and reading your first structured summary.",
    intro: [
      "Good hardware should go from box to habit in one sitting. Here's the ten-minute path.",
    ],
    h1: "The ten-minute path",
    p1: [
      "Charge while you install the Recolx app (iOS/Android). Pair over Bluetooth from the app's device screen. Record thirty seconds of yourself describing tomorrow's tasks. Watch it return as a transcript plus structured summary — your to-dos already extracted. That first artifact teaches the whole product.",
    ],
    h2: "Three settings worth touching on day one",
    p2: [
      "Confirm your primary languages (code-switching included), set recording names to something searchable ('Client — date' beats 'Recording 47'), and run one real-condition test in your actual meeting room — the five-minute validation that makes every later recording trustworthy.",
    ],
    faqs: [
      { q: "Does the device work before pairing?", a: "It records standalone immediately; pairing unlocks the AI pipeline — transcripts and summaries flow once the app syncs." },
      { q: "Can I pair with a new phone later?", a: "Yes — your account carries the archive; pairing follows the account, not the handset." },
    ],
    verdict: "Ten minutes to the first summary, one meeting to the habit — setup is the easy part by design.",
  },
  {
    slug: "how-to-get-best-summaries-recolx",
    title: "Getting the Best AI Summaries: Small Recording Habits, Big Output Gains",
    description:
      "The recording habits that measurably improve summary quality — placement, framing, and the closing recap.",
    intro: [
      "The AI is fixed; your inputs aren't. Three habits upgrade every summary you'll ever generate.",
    ],
    h1: "The three habits",
    p1: [
      "Placement: center-table, clear of laptop fans and teacups. Framing: open recordings with one spoken line of context — 'Vendor negotiation, Acme pricing, 12 Jan' — which anchors the summary's focus. The closing recap: spend the last ninety seconds restating decisions and owners aloud; the to-do list returns the final agreed version, not the mid-meeting drafts.",
    ],
    h2: "Templates as a force multiplier",
    p2: [
      `Match the template to the session type — meeting minutes, lecture notes, interview debrief — from the ${F.templates} library. The right template turns the same transcript into the right document; browsing the library once pays off across every future recording.`,
    ],
    faqs: [
      { q: "Does speaking order matter in multi-person meetings?", a: "Natural turn-taking summarizes fine; the closing-recap habit matters far more than mid-meeting discipline." },
      { q: "Can I regenerate a summary with a different template?", a: "Yes — the transcript is the source; re-summarize under another template whenever the first frame doesn't fit." },
    ],
    verdict: "Thirty seconds of framing and ninety of recap buy you summaries that file themselves.",
  },
  {
    slug: "how-to-use-ask-recolx-ai",
    title: "Ask Recolx AI: Turning Your Recording Archive into a Colleague with Perfect Recall",
    description:
      "Question patterns that unlock the archive — retrieval, synthesis, and accountability queries, with examples.",
    intro: [
      "Transcripts you scroll are storage; transcripts you question are intelligence. The question patterns below are the unlock.",
    ],
    h1: "Three query patterns",
    p1: [
      "Retrieval: 'What did Sharma quote for the annual contract?' — exact facts, sourced from the moment. Synthesis: 'Summarize every objection raised across this month's client calls' — patterns no single meeting shows. Accountability: 'What did I commit to in Friday's review?' — the query that ends Monday-morning archaeology.",
    ],
    h2: "Working habits that compound",
    p2: [
      "Name recordings consistently and the archive becomes addressable ('the Pune site visits'); question recordings the same day while context is warm; and before any recurring meeting, ask what last session left open — thirty seconds that makes you the best-prepared person in the room.",
    ],
    faqs: [
      { q: "Does it answer from one recording or the whole archive?", a: "Both patterns work — scope your question to a session or let it range across recordings for synthesis." },
      { q: "What if the answer isn't in any transcript?", a: "It's grounded in your recordings — absent content gets a null answer, not a hallucinated one, which is exactly what you want from a recall tool." },
    ],
    verdict: "The archive you can interrogate is the product; the recordings were just the ingestion.",
  },
  {
    slug: "71-pro-templates-guide",
    title: "The 71 Pro Templates, Mapped: Which Summary Format Fits Which Session",
    description:
      "A working map of Recolx's template library — meetings, academia, interviews, and personal formats, and when each earns its keep.",
    intro: [
      "Seventy-one templates is a library, not a menu — and libraries need maps. Here's the working one.",
    ],
    h1: "The library by territory",
    p1: [
      "Meeting territory: minutes, decision logs, standup digests, negotiation recaps. Academic: lecture notes, seminar summaries, research-interview debriefs. Professional: client consultations, case notes, site reports. Personal: journals, idea dumps, reading notes. Each template re-weights the same transcript toward its document's job — owners and deadlines for minutes, concepts and examples for lectures.",
    ],
    h2: "Curation as the feature",
    p2: [
      "Against competitors' 10,000-template bazaars, 71 curated formats is a deliberate stance: every slot earns its place, findable in seconds, no community-content quality lottery. Pick three for your recurring sessions and template choice disappears into muscle memory.",
    ],
    faqs: [
      { q: "Can one recording use multiple templates?", a: "Yes — re-render the transcript under different templates when one session feeds two documents (minutes for the team, a brief for your manager)." },
      { q: "What if no template fits my niche?", a: "The structured default plus Ask Recolx AI covers edge cases — question the transcript into any shape a template doesn't provide." },
    ],
    verdict: "Map once, pick three, stop thinking about it — that's what a curated library is for.",
  },
  {
    slug: "export-share-recordings-notes",
    title: "Exporting and Sharing from Recolx: Notes into Email, Docs, and Team Tools",
    description:
      "Getting transcripts and summaries out of the app and into your actual workflows — formats, destinations, and habits.",
    intro: [
      "Notes earn value when they leave the app. The export paths are deliberately boring — text goes where text goes.",
    ],
    h1: "The paths out",
    p1: [
      "Summaries and transcripts export as clean text: share-sheet into email and chat, paste into docs and CRMs, archive into your knowledge base. No proprietary formats, no export paywalls — your content behaves like content, which is rarer in this category than it should be.",
    ],
    h2: "Sharing habits that build trust",
    p2: [
      "Circulate meeting summaries same-day while memory is warm; send interviewees their transcript when promised (professional gold); and for teams, standardize the destination — minutes always to the same channel — so the archive builds in one place people check.",
    ],
    faqs: [
      { q: "Can I bulk-export my archive?", a: "Your recordings and texts are exportable yours — including when migrating tools, which is the honest test of data ownership." },
      { q: "Do exports include the audio?", a: "Audio and text both live under your control; share the text by default, the audio when the record itself matters." },
    ],
    verdict: "Open text out, no ransom at the door — the export story is short because it's right.",
  },
  {
    slug: "recolx-battery-care-tips",
    title: "Making 30 Hours Last Years: Battery Care for Your Recorder",
    description:
      "Simple charging habits that preserve long-term battery health — plus what actually drains recorder batteries.",
    intro: [
      "A 30-hour battery is a budget; care habits decide how it holds up across years of ownership.",
    ],
    h1: "Habits that preserve capacity",
    p1: [
      "Charge during desk time rather than running to empty weekly; avoid parked-car heat (heat ages lithium faster than cycles do); and for long storage, leave a partial charge rather than full or flat. Standard lithium hygiene — the device asks nothing exotic.",
    ],
    h2: "What actually drains it",
    p2: [
      `Active recording is the honest draw; standby sips. The ${F.battery} budget means a typical meeting load charges weekly — and because transcription runs app-side, AI usage costs your phone's battery nothing extra either.`,
    ],
    faqs: [
      { q: "Can I record while charging?", a: "Desk sessions can run on power — handy for all-day workshops near an outlet." },
      { q: "When should battery health concern me?", a: "If a full charge stops covering your normal week, support is the move — years in, not months." },
    ],
    verdict: "Boring charging habits, long device life — the 30-hour budget does the daily heavy lifting.",
  },
  {
    slug: "recolx-troubleshooting-common-issues",
    title: "Recolx Tap Troubleshooting: The Five Most Common Issues, Solved in Order",
    description:
      "Pairing, sync, audio quality, language output, and limits — the quick-fix sequence for each.",
    intro: [
      "Most issues in any paired-device product are the same five, and each has a boring fix. In order:",
    ],
    h1: "The five fixes",
    p1: [
      "Pairing: Bluetooth off-on, app restart, re-pair from the device screen — in that order. Sync delays: check the app's connection and let a large backlog finish; recordings are safe on-device meanwhile. Thin audio: re-check placement before suspecting hardware — distance and fan noise explain most complaints. Wrong-language output: confirm language settings match the session's actual mix. Limit reached: that's the Starter allowance working as designed — wait for the month or upgrade deliberately.",
    ],
    h2: "When it's genuinely support's turn",
    p2: [
      "Persistent pairing failure across phones, battery collapse, or physical damage: that's warranty-and-support territory via your purchase channel — Amazon purchases carry the listing's stated terms plus Amazon's own processes.",
    ],
    faqs: [
      { q: "Do I lose recordings during app issues?", a: "Capture is on-device and independent — app-side hiccups delay processing, never the recording itself." },
      { q: "Where do updates come from?", a: "App updates arrive through the store like any app; the AI pipeline improves server-side with zero user action." },
    ],
    verdict: "Five issues, five boring fixes, recordings safe throughout — keep this page bookmarked and panic never.",
  },
  {
    slug: "build-second-brain-with-recordings",
    title: "Build a Searchable Second Brain from Your Recordings — Deliberately",
    description:
      "The deliberate alternative to always-on wearables: a naming system, weekly review, and AI queries that compound into real personal knowledge.",
    intro: [
      "You don't need an always-listening pendant to build a second brain — you need deliberate capture and a system that compounds. Here's that system.",
    ],
    h1: "The system: capture, name, review",
    p1: [
      "Capture every session that carries obligations or insight — meetings, classes, ideas spoken aloud. Name on a fixed scheme (context — topic — date) so the archive stays addressable. Review weekly: ten minutes skimming the week's summaries, flagging open loops into your task system.",
    ],
    h2: "Compounding through queries",
    p2: [
      "The payoff arrives through Ask Recolx AI at range: 'everything I've recorded about the Pune expansion', 'every book recommendation from any conversation this quarter'. Months in, your own spoken history becomes a queryable asset — the second-brain promise, minus the surveillance pendant and its subscription.",
    ],
    faqs: [
      { q: "How is this different from ambient wearables?", a: "Deliberate capture means consent-clean recordings, zero noise to search through, and no always-on social cost — you keep the compounding archive without recording your life indiscriminately." },
      { q: "How long until the archive feels valuable?", a: "The first 'wait, I can just ask' moment typically lands within two weeks of consistent capture — and the asset only appreciates." },
    ],
    verdict: "A second brain is a habit wearing a gadget — this one costs ₹8,999 once and respects the rooms you're in.",
  },
];

export const planPosts: Post[] = build(
  planDefs.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: "plans-pricing" as const,
    competitorNote: d.competitorNote,
    intro: d.intro,
    sections: [
      { h: d.h1, p: d.p1 },
      { h: d.h2, p: d.p2 },
    ],
    faqs: d.faqs,
    verdict: d.verdict,
  }))
);

export const howtoPosts: Post[] = build(
  howtoDefs.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: "how-to" as const,
    intro: d.intro,
    sections: [
      { h: d.h1, p: d.p1 },
      { h: d.h2, p: d.p2 },
    ],
    faqs: d.faqs,
    verdict: d.verdict,
  }))
);
