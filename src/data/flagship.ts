export type GrowthTrackKey = "pods" | "cases" | "leadership";
export type HeadspaceMoodKey = "jitters" | "overwhelmed" | "quiet" | "ready";
export type EcosystemTabKey = "immersion" | "startup" | "nutrients" | "committee";

export const GROWTH_TRACKS: Record<
  GrowthTrackKey,
  {
    code: string;
    cadence: string;
    title: string;
    desc: string;
    metrics: [string, string][];
  }
> = {
  pods: {
    code: "TRACK 01 // PEER PODS",
    cadence: "3x / WEEK · 45 MIN",
    title: "Micro-rooms engineered to eliminate mic fright in 14 days.",
    desc: "Every pod caps at 6 students paired by comfort tier. You speak for 30 to 60 seconds, receive two specific strength notes and one cadence tweak, and never face judgment or public rankings.",
    metrics: [
      ["6 max", "Peers per room"],
      ["100%", "Opt-in camera policy"],
      ["14 days", "Avg comfort shift"],
    ],
  },
  cases: {
    code: "TRACK 02 // CASE LABS",
    cadence: "SUNDAYS · 90 MIN",
    title: "Solve real Indian product & consulting problems in live teams.",
    desc: "Move beyond memorized frameworks. Tackle quick-commerce unit economics, UPI monetization, and campus startup turnarounds with peer teardowns and structured 3-minute synthesis rounds.",
    metrics: [
      ["400+", "Cases solved"],
      ["4-person", "Squad format"],
      ["Live", "Alumni teardown"],
    ],
  },
  leadership: {
    code: "TRACK 03 // LEADERSHIP",
    cadence: "COHORT · 8 WEEKS",
    title: "Run pods, mentor first-years, and lead a city or campus chapter.",
    desc: "Learn calm facilitation, conflict resolution, and zero-ego community building by actually hosting speaking tables and coordinating city chapter meetups across 45+ colleges.",
    metrics: [
      ["14+", "Active initiatives"],
      ["45+", "Colleges represented"],
      ["Zero fee", "Always free"],
    ],
  },
};

export const PROMPTS = [
  {
    cat: "CAMPUS & TECH",
    text: "Should Indian universities replace the 75% attendance rule with verifiable project sprints?",
    hint: "Tip: Open with a clear stance in 5 seconds, give one campus example, close with a tradeoff.",
  },
  {
    cat: "PRODUCT & ECONOMICS",
    text: "Why do 10-minute delivery apps work in Bengaluru high-rises but struggle in Tier-3 towns?",
    hint: "Tip: Anchor on order density, rider utilization, and basket size in 3 crisp beats.",
  },
  {
    cat: "OWNERSHIP",
    text: "Your hackathon teammate stops replying 12 hours before demo day. What do you say to the team?",
    hint: "Tip: Lead with calm ownership, triage scope in 10 seconds, and keep morale intact.",
  },
  {
    cat: "CAREER CLARITY",
    text: "Is a generalist skill stack underrated for Indian undergrads chasing specialized titles?",
    hint: "Tip: Contrast shallow multitasking with T-shaped curiosity backed by one story.",
  },
  {
    cat: "LEADERSHIP",
    text: "How do you invite the quietest student in a club meeting to speak without putting them on the spot?",
    hint: "Tip: Focus on psychological safety, pre-shared prompts, and low-stakes pairing.",
  },
];

export const MOOD_REPLIES: Record<
  HeadspaceMoodKey,
  { label: string; reply: string }
> = {
  jitters: {
    label: "Pre-stage jitters",
    reply:
      "Normal nervous energy means you care. Take one 4-second inhale, drop your shoulders, and treat the next 30 seconds as a voice note to one friend.",
  },
  overwhelmed: {
    label: "Academic overload",
    reply:
      "Pause the performance pressure. Pick one small task after this check-in, or drop into tonight’s Late-Night Headspace Reset pod — no preparation needed.",
  },
  quiet: {
    label: "Quiet & hesitant",
    reply:
      "You do not need to be the loudest person in the room to be heard. Start with a 20-second reflection in an Introvert Safe Circle with cameras off.",
  },
  ready: {
    label: "Steady & ready",
    reply:
      "Channel that steadiness into clarity: slow your first sentence by 10% and leave a deliberate half-second pause before your closing takeaway.",
  },
};

export const STREAK_RANKS = [
  { name: "Bronze 2", subtitle: "First Voice", range: "0–4 days", min: 0, next: 5, nextName: "Bronze 1", tier: "bronze" },
  { name: "Bronze 1", subtitle: "Steady Mic", range: "5–9 days", min: 5, next: 10, nextName: "Silver 2", tier: "bronze" },
  { name: "Silver 2", subtitle: "Case Ready", range: "10–17 days", min: 10, next: 18, nextName: "Silver 1", tier: "silver" },
  { name: "Silver 1", subtitle: "Pod Mentor", range: "18–29 days", min: 18, next: 30, nextName: "Gold 1", tier: "silver" },
  { name: "Gold 1", subtitle: "Stage Architect", range: "30+ days", min: 30, next: 30, nextName: "Max Rank", tier: "gold" },
] as const;

export interface PlaybookItem {
  id: string;
  category: "Speaking" | "Case & Consulting" | "Wellness" | "Leadership";
  readTime: string;
  title: string;
  summary: string;
  steps: string[];
}

export const PLAYBOOKS: PlaybookItem[] = [
  {
    id: "prep-30s",
    category: "Speaking",
    readTime: "4 min read",
    title: "The 30-Second PREP Spine for Placement GDs & Impromptu Pods",
    summary: "Point, Reason, Example, Point — stop rambling mid-sentence when put on the spot.",
    steps: [
      "0–5s (Point): State your thesis in under 12 words before explaining why.",
      "5–16s (Reason): Give one structural mechanism instead of listing five weak adjectives.",
      "16–25s (Example): Ground it in an Indian market, campus, or personal observation.",
      "25–30s (Point): Restate the thesis cleanly and stop — never trail off with 'so yeah'.",
    ],
  },
  {
    id: "guesstimate-india",
    category: "Case & Consulting",
    readTime: "6 min read",
    title: "Tier-1 & Tier-2 India Guesstimate Sanity Benchmarks",
    summary:
      "Population splits, smartphone penetration, and quick-commerce AOV anchors that hold up in live interviews.",
    steps: [
      "Keep urban vs rural segmentation explicit before multiplying household metrics.",
      "Sanity-check final outputs against real Indian daily throughput (e.g., metro ridership or UPI volumes).",
      "Narrate assumptions out loud while writing so interviewers co-solve with you.",
    ],
  },
  {
    id: "silence-reset",
    category: "Wellness",
    readTime: "3 min read",
    title: "The Pre-Stage 4-7-8 Reset for Adrenaline Spikes",
    summary:
      "How to settle racing heartbeats and vocal tremor two minutes before a presentation.",
    steps: [
      "Exhale completely through your mouth before your first inhale to reset CO2 balance.",
      "Drop your jaw and slow your very first 6 words intentionally by 15%.",
      "Treat the audience as one curious peer rather than an evaluation panel.",
    ],
  },
  {
    id: "pm-teardown",
    category: "Case & Consulting",
    readTime: "5 min read",
    title: "3-Minute Product Teardown Template for Campus Case Comps",
    summary:
      "Skip 20-slide bloat: diagnose user friction, north-star metric, and realistic MVP scope.",
    steps: [
      "Define the sharpest user persona and the exact moment current workflows break.",
      "Quantify impact with one primary metric and one guardrail metric.",
      "Show why your solution ships in 6 weeks without heavy ops overhead.",
    ],
  },
  {
    id: "pod-facilitation",
    category: "Leadership",
    readTime: "5 min read",
    title: "Hosting Zero-Ego Peer Pods on Your Campus",
    summary:
      "How Chapter Leads structure 45-minute sessions where quiet newcomers speak twice.",
    steps: [
      "Open with a 2-minute check-in question everyone answers in one sentence.",
      "Model vulnerability first — hosts take the first 30s prompt imperfectly on purpose.",
      "Enforce the 2-glows, 1-grow feedback rule so critique stays actionable.",
    ],
  },
  {
    id: "filler-detox",
    category: "Speaking",
    readTime: "4 min read",
    title: 'Eliminating "Basically", "Like", and "Actually" in 7 Days',
    summary: "Replace verbal crutches with high-authority 0.5-second pauses.",
    steps: [
      "Record two 30s Booth runs daily and track only one target filler word per week.",
      "Press your thumb against your index finger whenever you need a half-second to think.",
      "Embrace silence between sentences — listeners perceive pauses as composure.",
    ],
  },
];

export interface EcosystemProgram {
  key: EcosystemTabKey;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  desc: string;
  highlights: [string, string][];
  trackIdx: number;
  ctaLabel: string;
}

export const ECOSYSTEM_PROGRAMS: Record<EcosystemTabKey, EcosystemProgram> = {
  immersion: {
    key: "immersion",
    code: "PROGRAM 01 // NEW DELHI EDITION",
    label: "University Immersion",
    title: "Where academic theory meets real-world execution.",
    subtitle: "Institutional Experiential Learning · 3–7 Days · Cohort 30+",
    desc: "InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi — combining live market sprints, strategic mind games, and structured behavioural observation.",
    highlights: [
      ["Pedagogy & Sprints", "Live market challenges and real corporate problem statements"],
      ["Mind Games", "High-stakes simulation rounds with behavioral debriefs"],
      ["Delhi Exposure", "Startup ecosystem visits & cultural cohort immersion"],
    ],
    trackIdx: 7,
    ctaLabel: "Request Cohort Proposal",
  },
  startup: {
    key: "startup",
    code: "PROGRAM 02 // BUILDERS LAUNCHPAD",
    label: "Startup Launchpad",
    title: "Turn campus theories into shipped MVPs and co-founder pods.",
    subtitle: "Weekly Peer Check-ins · Zero Card-Swapping Ego",
    desc: "Our weekly peer check-in focuses on getting early customer feedback, resolving launch roadblocks, and pairing CA, MBA, and engineering minds who complement your operating skills.",
    highlights: [
      ["MVP Testing", "Launch functional mockups to 5,000+ supportive student testers"],
      ["Co-Founder Match", "Cross-pollinate tech, finance (CA), and GTM (MBA) talent"],
      ["Venture Pitching", "Safe weekend showcase feedback before external demo days"],
    ],
    trackIdx: 3,
    ctaLabel: "Submit Startup Outline",
  },
  nutrients: {
    key: "nutrients",
    code: "PROGRAM 03 // PEER INTELLECTUAL HUB",
    label: "Mind Nutrients",
    subtitle: "Invite-Only · 6–7 Builders · 10-Minute Teaching Sprints",
    title: "Teach complex modern frameworks under strict 10-minute timers.",
    desc: "Every week, groups of 6–7 student builders research modern topics — operations, valuation, startup models, and consulting case trees — independently and teach peers in crisp 10-minute bursts.",
    highlights: [
      ["Rapid Structuring", "Distill dense concepts into clear 10-minute mental models"],
      ["Learn by Teaching", "Peer cross-examination locks in deep placement recall"],
      ["Zero-Jealousy Pods", "Strictly invite-only batches forged from weekend showcases"],
    ],
    trackIdx: 2,
    ctaLabel: "Apply for Invite Allocation",
  },
  committee: {
    key: "committee",
    code: "PROGRAM 04 // GOVERNANCE & STEWARDSHIP",
    label: "National Core Committee",
    subtitle: "Tenure 2026 – 2027 · Energetic · People-Oriented · Cultivated",
    title: "Recognizing the student & alumni leaders steering InteractUp nationally.",
    desc: "Dedicated student leaders and alumni who run weekend speaking battles, mentor small-town cohorts, and uphold InteractUp's 100% free, zero-ego community culture across India.",
    highlights: [
      ["45+ Campuses", "Coordinate city mixers and campus speaking chapters"],
      ["120+ Showcases", "Adjudicate Orator's Arena & inter-college debate finals"],
      ["Merit Track", "Earned through consistent community contribution, never sold"],
    ],
    trackIdx: 8,
    ctaLabel: "Explore Committee Track",
  },
};

export interface ArchiveEntry {
  id: string;
  cat: "Leader Talks" | "Debates & Battles" | "Reels & Clips" | "Workshops & Meetups";
  title: string;
  speaker: string;
  duration: string;
  summary: string;
  takeaways: string[];
}

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: "g-bain",
    cat: "Leader Talks",
    title: "Case Interview & Operations Mastery",
    speaker: "VP, Bain & Company",
    duration: "44 min Masterclass",
    summary:
      "Case interview frameworks, issue-tree discipline, and boardroom communication directly from a top-tier consulting leader.",
    takeaways: [
      "Frame MECE branches in under 90 seconds before requesting data.",
      "State the business implication after every calculation — never stop at a raw number.",
    ],
  },
  {
    id: "g-volvo",
    cat: "Leader Talks",
    title: "Recruitment Psychology & Resume Casing",
    speaker: "HR Lead, Volvo India",
    duration: "38 min Session",
    summary:
      "Deep dive into what recruiters look for beyond GPA, structured behavioral storytelling, and building real communication value.",
    takeaways: [
      "Replace generic leadership adjectives with one measurable ownership decision.",
      "Handle stress-interview follow-ups with a calm 1-second pause.",
    ],
  },
  {
    id: "g-paytm",
    cat: "Leader Talks",
    title: "Scaling Products & Tech Operations (Agam Agarwal + VP Paytm)",
    speaker: "VP, Paytm & Tech Lead Agam Agarwal",
    duration: "46 min Fireside",
    summary:
      "Shipping consumer products at Indian scale, breaking operational bottlenecks, and starting up as Gen-Z student builders.",
    takeaways: [
      "Talk to 15 users in person before writing a single scaling microservice.",
      "Track one north-star retention loop instead of vanity signups.",
    ],
  },
  {
    id: "g-mockpress",
    cat: "Reels & Clips",
    title: "Mock Press Simulations & JAM 2.0 Speaking Clash",
    speaker: "Student Builders · Live Cross-Exam",
    duration: "02:40 Highlight Reel",
    summary:
      "High-energy mock press roleplays (Samay Raina & Rahul Gandhi press conference formats) and 60-second Just A Minute rounds.",
    takeaways: [
      "Hold vocal steadiness and eye contact when rapid-fire questions interrupt your flow.",
      "Pivot tough questions back to your core thesis in one bridge sentence.",
    ],
  },
  {
    id: "g-orator",
    cat: "Debates & Battles",
    title: "The Orator's Arena & Turncoat Debate Challenge",
    speaker: "Coached by Mrs. Shweta Shukla",
    duration: "3-Day Sprint",
    summary:
      "Impromptu turncoat rounds where speakers switch stances mid-speech to build mental agility and eliminate stage fright.",
    takeaways: [
      "Steelman the opposing side convincingly on cue without losing composure.",
      "Receive peer-evaluated clarity scorecards after every round.",
    ],
  },
  {
    id: "g-scaleup",
    cat: "Workshops & Meetups",
    title: "StartUp to ScaleUp & CV Mock Interview Clinic",
    speaker: "Satya Mehta & Bangalore Chapter",
    duration: "Workshop + Mixer",
    summary:
      "Founding operations checklists, 1-on-1 CV feedback directories, and zero-ego offline networking across CA, MBA, and tech peers.",
    takeaways: [
      "Strip CV bullets down to Action + Metric + Context.",
      "Leave with warm peer referrals instead of cold LinkedIn requests.",
    ],
  },
];

export const STUDENT_VOICES = [
  {
    name: "Arjun S.",
    role: "MBA Student, Class of 2026",
    quote:
      "In my first week at B-school, I shook every time a professor called my name. Four weeks at InteractUp completely rewired my confidence. I ended up placing in top-bracket consulting.",
  },
  {
    name: "Rhea K.",
    role: "Undergraduate Leader, Delhi Chapter",
    quote:
      "Most college clubs are about ego and hierarchy. InteractUp is the complete opposite. It is an authentic safe space where people genuinely cheer for your growth.",
  },
  {
    name: "Tanvi M.",
    role: "National Core Committee Member",
    quote:
      "The Connect Circles saved my mental health during placement season. Having a group of 5,000 supportive peers behind you makes you unstoppable.",
  },
] as const;

export const IMPACT_LEGACY = {
  metrics: [
    ["5,000+", "Active Student Members", "Across 45+ premier institutions"],
    ["120+", "National Showcases", "Impromptu & parliamentary formats"],
    ["15,000+", "Peer Connections", "Zero business-card transactional bias"],
    ["98%", "Anxiety Reduction", "Reported within first 3 speaking cohorts"],
  ],
  foundations: [
    {
      title: "Fearless Impromptu Expression",
      desc: "We throw away rehearsed scripts. Members practice spontaneous 2-minute table topics with instant, supportive feedback.",
    },
    {
      title: "Non-Transactional Fellowship",
      desc: "No corporate pretenses or resume bragging. First-year undergrads connect as genuine peers with MBA scholars and founders.",
    },
    {
      title: "Placement & Corporate Edge",
      desc: "Members master spontaneous case studies, unstructured group discussions, and high-pressure interview storytelling.",
    },
    {
      title: "Mental Wellness & Sanctuary",
      desc: "Academic burnout and isolation are real. Weekly curated wellness mixers offer an empathetic space to decompress and be heard.",
    },
  ],
  milestones: [
    {
      tag: "Flagship Event",
      title: "National Inter-College Impromptu Debate Championship",
      desc: "Over 1,200 delegates across 35 campuses competed in spontaneous clash rounds adjudicated by debate masters and alumni.",
    },
    {
      tag: "Community Outreach",
      title: "Tier-2 & Tier-3 Equal Expression Fellowship",
      desc: "Sponsored 100% free speech coaching and English fluency cohorts for 850+ students from small-town colleges seeking equal placement footing.",
    },
    {
      tag: "Executive Mentorship",
      title: "Corporate Leaders Fireside & Casing Conclave",
      desc: "Partnered with industry directors and McKinsey/BCG alumni to deliver practical casing masterclasses and boardroom simulations.",
    },
  ],
} as const;

export const ANNOUNCEMENTS = [
  {
    id: "ann-1",
    date: "MON / WED SLOTS OPEN",
    title: "Mrs. Shweta Shukla's Certified Fluency Chapters",
    detail: "2 remaining slot allocations for intensive 4-person coaching batches.",
  },
  {
    id: "ann-2",
    date: "THIS SUNDAY · 7:00 PM IST",
    title: "National Case Lab #42: ONDC Seller Economics",
    detail: "Open 4-student squad matching. Zero prior consulting resume needed.",
  },
  {
    id: "ann-3",
    date: "NIGHTLY · 10:30 PM IST",
    title: "Exam Season Headspace Listening Rooms",
    detail: "Camera-off peer decompression led by trained student listeners.",
  },
  {
    id: "ann-4",
    date: "APPLICATIONS OPEN",
    title: "National Core Committee & Winter Campus Leads (2026–27)",
    detail: "Launch an official InteractUp speaking circle on your campus.",
  },
] as const;

export const CHAPTERS = [
  { id: "blr", city: "Bengaluru", venue: "Indiranagar Rooftop Library", schedule: "Sat · 4:30 PM IST", seats: 14 },
  { id: "bom", city: "Mumbai", venue: "Bandra West Community Studio", schedule: "Sun · 11:00 AM IST", seats: 11 },
  { id: "del", city: "Delhi NCR", venue: "Hauz Khas Student Commons", schedule: "Sat · 5:00 PM IST", seats: 9 },
  { id: "hyd", city: "Hyderabad", venue: "Jubilee Hills Coffee Courtyard", schedule: "Sun · 4:00 PM IST", seats: 16 },
  { id: "global", city: "Online Global", venue: "InteractUp Live Audio Stage", schedule: "Wed & Fri · 8:30 PM IST", seats: 42 },
] as const;

export const APPLICATION_TRACKS = [
  {
    id: "pod-member",
    num: "01",
    name: "Connect Circle & Peer Speaking Pod",
    tag: "Core",
    desc: "Join a weekly 6–10 student speaking & wellness circle tailored to your comfort tier.",
    specificLabel: "Current Speaking Comfort (1–10) *",
    specificPlaceholder: "e.g., 4 — nervous in group calls",
    noteLabel: "What speaking fear or goal do you want to tackle in 30 days? *",
  },
  {
    id: "fluency",
    num: "02",
    name: "Certified Fluency Coaching (4-Person)",
    tag: "Coaching",
    desc: "Secure your place in Mrs. Shweta Shukla's weekly 4-person fluency batch.",
    specificLabel: "Preferred Batch Day *",
    specificPlaceholder: "e.g., Mon / Wed evenings",
    noteLabel: "What fluency or stage presence challenge would you like coached? *",
  },
  {
    id: "case-lab",
    num: "03",
    name: "Mind Nutrients & Case Lab Cohort",
    tag: "Strategy",
    desc: "Solve weekly consulting, valuation, and PM challenges in 4–6 person squads.",
    specificLabel: "Preferred Case Focus *",
    specificPlaceholder: "e.g., Product teardowns / Consulting",
    noteLabel: "Share one product or business problem you find fascinating *",
  },
  {
    id: "syndicate",
    num: "04",
    name: "Blueprint Syndicate & Startup Launchpad",
    tag: "Startups",
    desc: "Co-create early-stage MVPs, find CA/MBA/tech co-founders, and pitch safely.",
    specificLabel: "Missing Co-Founder Skill or Role *",
    specificPlaceholder: "e.g., Looking for full-stack builder / GTM lead",
    noteLabel: "Describe your startup idea or operational problem in 2 sentences *",
  },
  {
    id: "theatre",
    num: "05",
    name: "Weirdo Theatre Collective",
    tag: "Creative",
    desc: "Volunteer for script-reading, expressive voice modulation, and live acting meetups.",
    specificLabel: "Interest Area *",
    specificPlaceholder: "e.g., Scriptwriting / Voice / Stage acting",
    noteLabel: "Share one creative story or play style you love *",
  },
  {
    id: "mba",
    num: "06",
    name: "Professionals Group (MBA / CA)",
    tag: "PG & CA",
    desc: "Join local MBA & CA city networking meetups and zero-ego case huddles.",
    specificLabel: "B-School / CA Stage & City *",
    specificPlaceholder: "e.g., MBA 1st Year · Mumbai",
    noteLabel: "What peer conversations or case practice are you seeking? *",
  },
  {
    id: "nonmba",
    num: "07",
    name: "Professionals Group (Non-MBA)",
    tag: "Corporate",
    desc: "Unlock local corporate chapters, CV reviews, and zero-ego referral circles.",
    specificLabel: "Current Role & City *",
    specificPlaceholder: "e.g., Software Engineer · Bengaluru",
    noteLabel: "What soft-skill or career switch milestone are you targeting? *",
  },
  {
    id: "immersion",
    num: "08",
    name: "University Immersion (New Delhi)",
    tag: "Campus",
    desc: "Bring multi-day market sprints and experiential pedagogy to your university cohort.",
    specificLabel: "Department & Cohort Size *",
    specificPlaceholder: "e.g., 45 BBA/B.Tech students",
    noteLabel: "Share preferred dates and learning outcomes for your college *",
  },
  {
    id: "committee",
    num: "09",
    name: "National Core Committee (2026–27)",
    tag: "Leadership",
    desc: "Steer campus chapters, moderate pods, and shape InteractUp nationally.",
    specificLabel: "Estimated Campus / City Reach *",
    specificPlaceholder: "e.g., Can mobilize 30+ peers",
    noteLabel: "Why do students on your campus need a safe speaking space? *",
  },
] as const;

export const MATCH_MAP: Record<
  string,
  { title: string; trackIdx: number; desc: string }
> = {
  speaking: {
    title: "Introvert-Friendly Speaking Circle",
    trackIdx: 0,
    desc: "6-student small pod · 30s warm-up prompts · Opt-in camera",
  },
  cases: {
    title: "Sunday Consulting & Product Case Squad",
    trackIdx: 2,
    desc: "4-student squad · Live India unit-economics & PM teardowns",
  },
  leadership: {
    title: "National Core & Campus Chapter Accelerator",
    trackIdx: 8,
    desc: "Host local speaking circles · Mentor newcomers across 45+ colleges",
  },
  wellness: {
    title: "Connect Circle & Quiet Listening Room",
    trackIdx: 0,
    desc: "Zero-pressure emotional reset · Late-night peer support",
  },
};
