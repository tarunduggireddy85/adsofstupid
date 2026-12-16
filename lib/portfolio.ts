/*
 * portfolio.adsofstupid.com — everything the portfolio shows, in one place.
 *
 * Served by this same Next.js app: middleware.ts rewrites every request on the
 * portfolio.* host to the /portfolio routes (locally: http://portfolio.localhost:3000).
 *
 * Sources (keep it that way — no invented numbers):
 *  - Career, results, skills, education: Tharun's resume (Dec 2026).
 *  - Ad campaign numbers: Meta Ads Manager exports, 5 ad accounts, Oct 2023 – Nov 2026
 *    (confirmed true by Tharun).
 *  - Platform features: this repo's code.
 *  - Claude Code work: .claude/agents/aos-*.md and the ads-of-stupid-motion skill.
 */

export const PORTFOLIO_URL = "https://portfolio.adsofstupid.com";

export const PERSON = {
  name: "Tharun Duggireddy",
  role: "Digital marketing specialist",
  location: "Pune, Maharashtra",
  email: "tarunduggireddy85@gmail.com",
  phone: "+91 91724 60437",
  phoneHref: "tel:+919172460437",
  linkedin: "https://www.linkedin.com/in/tharun-duggireddy-digital-marketer/",
  resume: "/portfolio/tharun-duggireddy-resume.pdf",
  photo: "/portfolio/tharun.webp",
  summary:
    "3+ years across the full funnel: paid lead generation for a securities and commodities advisory firm, app installs for an entertainment app, and SEO and inbound acquisition for a B2B IT services company. I also founded Ads of Stupid, where I run the ads, build the websites and edit the reels myself."
};

export interface Highlight {
  value: string;
  label: string;
  where: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { value: "400+", label: "Meta leads a day on ₹4–5 lakh a month", where: "Commodity Samachar Securities" },
  { value: "−50%", label: "Cost per lead after a funnel rebuild", where: "Commodity Samachar Securities" },
  { value: "+30%", label: "Organic traffic in six months", where: "IntelliSource Technologies" },
  { value: "350+", label: "App installs a day at ₹2–4 each", where: "Into Hundred Software" }
];

/* The journey strip, oldest first. */
export interface Milestone {
  year: string;
  title: string;
  note: string;
}

export const JOURNEY: Milestone[] = [
  { year: "2021", title: "BBA in Marketing", note: "Sri Balaji University, Pune" },
  { year: "2022", title: "First freelance clients", note: "Took small businesses online" },
  { year: "2023", title: "Into Hundred Software", note: "App install and search campaigns" },
  { year: "2024", title: "Commodity Samachar Securities", note: "Owned lead generation" },
  { year: "2025", title: "IntelliSource Technologies", note: "SEO and inbound for B2B IT" },
  { year: "2026", title: "Ads of Stupid", note: "Built and run my own agency platform" }
];

export interface Role {
  company: string;
  title: string;
  dates: string;
  context: string;
  points: string[];
  tags: string[];
}

/* Detailed experience, newest first (how hiring teams read it). */
export const EXPERIENCE: Role[] = [
  {
    company: "IntelliSource Technologies",
    title: "Digital marketing executive",
    dates: "Sep 2025 – present",
    context: "B2B IT services firm serving enterprise healthcare clients. I own organic growth and inbound client acquisition.",
    points: [
      "Run the website end to end in the CMS: publish and update pages and posts, audit for broken links, outdated pages and missing information, and chase each fix with the right owner until it's live.",
      "Grew organic traffic 30% in six months through technical SEO fixes, on-page work and link building, and raised Domain Authority to 20.",
      "Plan keyword research and the content calendar for 15–20 blog and social pieces a month with writers and designers.",
      "Built 4 go-to-market plans covering ICP mapping, audience and geo-targeting across 3 markets: 20% more qualified enterprise leads."
    ],
    tags: ["SEO", "CMS", "Content planning", "Go-to-market"]
  },
  {
    company: "Commodity Samachar Securities",
    title: "Digital marketing executive",
    dates: "May 2024 – Sep 2025",
    context: "Securities and commodities research and advisory firm. I owned digital lead generation for equity, commodity and derivatives advisory products sold to retail and HNI investors.",
    points: [
      "Cut cost per lead by 50% by restructuring the funnel and splitting campaigns by service.",
      "Scaled Meta lead-generation campaigns to 400+ leads a day on ₹4–5 lakh a month, optimising for lead quality, not just volume.",
      "Owned the pipeline from capture to hand-off: list accuracy, qualifying and routing enquiries to the advisory desk, and weekly lead-to-client reporting.",
      "Led a cross-functional team across creative, content and performance marketing: delegation, KPI tracking and reporting to leadership."
    ],
    tags: ["Meta ads", "Lead generation", "Financial services", "Team lead"]
  },
  {
    company: "Into Hundred Software",
    title: "Digital marketing analyst",
    dates: "Jan 2023 – Apr 2024",
    context: "Entertainment app. I ran user acquisition on Google.",
    points: [
      "Ran Google App Install and Search campaigns to 350+ installs a day at ₹2–4 per install; about 150 became active users, for a 3x return on in-app ad revenue.",
      "Brought acquisition costs down by testing creatives, refining geo-targeting and moving budget to where users were active."
    ],
    tags: ["Google Ads", "App campaigns", "User acquisition"]
  },
  {
    company: "Freelance",
    title: "Digital consultant and web developer",
    dates: "Jan 2022 – present",
    context: "Small businesses that needed to get online and start selling.",
    points: [
      "Took 5+ small businesses online end to end: branding, website build and paid strategy.",
      "Maintain their sites and e-commerce stores on Wix and Shopify, including content updates and product listings.",
      "Ran Meta campaigns for real estate, PGs, a homestay and D2C brands (selected work below)."
    ],
    tags: ["Wix", "Shopify", "Meta ads", "Web build"]
  }
];

export interface SkillGroup {
  title: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { title: "Paid and social", items: ["Meta Ads Manager", "Google Ads: Search, Display, App, Video", "YouTube Ads", "Click-to-WhatsApp and lead forms", "Audience and geo-targeting"] },
  { title: "SEO", items: ["Technical, on-page and off-page SEO", "Keyword research", "Content planning", "Link building", "Semrush", "Ahrefs", "Google Search Console"] },
  { title: "Analytics and tracking", items: ["GA4", "Google Tag Manager", "Meta Pixel", "Conversions API", "Conversion tracking", "KPI reporting"] },
  { title: "Leads and pipeline", items: ["Lead capture", "Qualification and routing to sales", "Nurture campaigns", "Lead-to-client tracking"] },
  { title: "Web and content", items: ["WordPress", "Shopify", "Wix", "Next.js and React", "Content audits", "Approval trails"] },
  { title: "AI and production", items: ["Claude Code", "ChatGPT", "Remotion (video in code)", "ElevenLabs voiceover", "Reel editing"] }
];

export const DOMAIN_KNOWLEDGE =
  "Equity, commodity and derivatives products, retail and HNI investor audiences, and a regulated advisory environment.";

/* ---------- Selected work (Meta Ads Manager numbers) ---------- */

export const AD_TOTALS = [
  { value: "₹1.46L", label: "Ad spend on Meta" },
  { value: "4,600+", label: "WhatsApp enquiries started" },
  { value: "2.6M+", label: "Ad impressions" },
  { value: "77", label: "Campaigns" }
];
export const AD_TOTALS_SOURCE = "Freelance and Ads of Stupid ad accounts only. Source: Meta Ads Manager exports, 5 ad accounts, Oct 2023 to Nov 2026.";

export const FEATURED = {
  client: "Shiv Nirman",
  sector: "Real estate · Meta ads + Instagram",
  title: "Shiv Nirman: 903 home-building enquiries at ₹21 each",
  intro: "Shiv Nirman does architecture, construction and interiors, from estimates and 3D elevations to plan sanction. I ran their lead ads and their Instagram, and edited the reels myself.",
  brief: "Get people planning a house to message, not just scroll past.",
  did: "9 campaigns: click-to-WhatsApp ads, an instant form and site-visit reels.",
  result: "878 WhatsApp chats and 25 form leads from ₹19,356. Best campaign: ₹9 a chat.",
  stats: [
    { value: "903", label: "Enquiries" },
    { value: "₹21", label: "Per enquiry" },
    { value: "379K", label: "Views, top reel" }
  ],
  rows: [
    { name: "Shiv leads (WhatsApp)", results: "226 chats", cost: "₹9.05", best: true },
    { name: "Shiv Nirman (WhatsApp)", results: "248 chats", cost: "₹19.96" },
    { name: "Shivnirman Infra (WhatsApp)", results: "116 chats", cost: "₹22.20" },
    { name: "New goal (WhatsApp, widest reach)", results: "285 chats", cost: "₹23.20" },
    { name: "Instant form", results: "25 leads", cost: "₹78.32" }
  ],
  takeaway: "WhatsApp beat the instant form by 3x to 8x on cost, so the budget moved there. 4.97L impressions in total.",
  link: "https://www.instagram.com/shiv_nirman/"
};

export interface Campaign {
  client: string;
  sector: string;
  big: string;
  bigLabel: string;
  line: string;
  metrics: { k: string; v: string }[];
}

export const CAMPAIGNS: Campaign[] = [
  { client: "Nexa PG & co-living", sector: "Rentals", big: "1,412", bigLabel: "WhatsApp enquiries", line: "Click-to-WhatsApp ads to fill beds in a PG. Four campaigns; the best one brought in 856 enquiries on its own.", metrics: [{ k: "Per enquiry", v: "₹4.73" }, { k: "Best campaign", v: "₹4.08" }, { k: "Spend", v: "₹6,674" }] },
  { client: "Balaji Homestay", sector: "Hospitality", big: "260", bigLabel: "WhatsApp enquiries", line: "Booking enquiries straight to WhatsApp for a homestay, for less than the price of a chai each.", metrics: [{ k: "Per enquiry", v: "₹2.34" }, { k: "Spend", v: "₹609" }, { k: "Impressions", v: "25K" }] },
  { client: "Wave Vinyl · Black Friday", sector: "D2C", big: "8,449", bigLabel: "Store visits", line: "Traffic and awareness ads for a vinyl speaker brand, built to push people onto the store page.", metrics: [{ k: "Per visit", v: "₹0.82" }, { k: "Best link CTR", v: "3.1%" }, { k: "Impressions", v: "6.1L" }] },
  { client: "MyVitaa", sector: "D2C supplements", big: "302", bigLabel: "WhatsApp leads", line: "Lead and engagement campaigns for a supplements brand, plus catalogue and UGC video tests.", metrics: [{ k: "Per lead", v: "₹43" }, { k: "Profile visits", v: "4,595" }, { k: "Impressions", v: "4.7L" }] },
  { client: "Perfume bottle brand", sector: "D2C", big: "224", bigLabel: "WhatsApp chats", line: "Engagement first, then a click-to-WhatsApp ad to the people who reacted.", metrics: [{ k: "Per chat", v: "₹4.13" }, { k: "Engagements", v: "3,438" }, { k: "Link CTR", v: "2.3%" }] },
  { client: "Durga PG", sector: "Rentals", big: "206", bigLabel: "Chats and calls", line: "WhatsApp and call ads for a PG, run alongside a separate call campaign for Durga Homes.", metrics: [{ k: "Per enquiry", v: "₹8.23" }, { k: "Spend", v: "₹1,695" }, { k: "Calls", v: "14" }] }
];

export interface Build {
  name: string;
  kind: string;
  img: string;
  alt: string;
  line: string;
  facts: string[];
  href?: string;
  hrefLabel?: string;
}

export const BUILDS: Build[] = [
  {
    name: "ADORN by SOC",
    kind: "E-commerce website",
    img: "/portfolio/work/adorn-home.webp",
    alt: "ADORN by SOC jewellery storefront homepage",
    line: "Storefront for a D2C fine-fashion jewellery brand: shop by category, occasion and finish, with cart, wishlist and gifting.",
    facts: ["Next.js", "Built with AI", "Jewellery"]
  },
  {
    name: "Kalki Panchang",
    kind: "Android app · Live on Google Play",
    img: "/portfolio/work/kalki-today.webp",
    alt: "Phone showing the Kalki Panchang app home screen",
    line: "A full Hindu Panchang that works offline: tithi, nakshatra, Rahu Kaal and Choghadiya for your own city, festivals with puja vidhi, 700 Gita verses, in English, Hindi, Marathi and Telugu. Grown with a Mahabharata reel series on Instagram.",
    facts: ["100+ downloads", "4 languages", "31K+ reel views"],
    href: "https://play.google.com/store/apps/details?id=com.kalki.app",
    hrefLabel: "Open on Google Play"
  }
];

export const KALKI_SCREENS = [
  { src: "/portfolio/work/kalki-today.webp", alt: "Phone showing the Kalki Panchang app home screen with tithi, sunrise and Rahu Kaal" },
  { src: "/portfolio/work/kalki-calendar.webp", alt: "Kalki daily Panchang app on a phone beside a puja thali and diya" },
  { src: "/portfolio/work/kalki-festivals.webp", alt: "Kalki Panchang app home screen in Marathi" }
];

export const SOCIAL = [
  { name: "Shiv Nirman · Instagram", big: "379K", bigLabel: "Views on one reel", line: "Site-progress reels for a construction firm, shot on site and edited by me. Five reels crossed 12K views.", metrics: [{ k: "Followers", v: "895" }, { k: "Posts", v: "39" }, { k: "2nd best reel", v: "67K" }] },
  { name: "Kalki · Mahabharata series", big: "31K+", bigLabel: "Reel views", line: "One story, one reel: the Mahabharata told in order, from Bhishma to Krishna, to grow the Kalki app.", metrics: [{ k: "Followers", v: "411" }, { k: "Top reel", v: "9.4K" }, { k: "Reels", v: "12" }] },
  { name: "Ads of Stupid · Instagram", big: "21.4K", bigLabel: "Views on the first reel", line: "My agency's own page. The first reel was boosted for 288 profile visits at ₹1.32 each.", metrics: [{ k: "Followers", v: "259" }, { k: "Profile visits", v: "288" }, { k: "Spend", v: "₹381" }] },
  { name: "Founding Brands reel", big: "28s", bigLabel: "Motion reel with voiceover", line: "A 28-second motion reel with an ElevenLabs voiceover, built in Remotion for my own click-to-WhatsApp campaign.", metrics: [{ k: "Length", v: "28s" }, { k: "Format", v: "9:16" }, { k: "Loudness", v: "−14 LUFS" }] }
];

export const CREATIVES = [
  { src: "/portfolio/creatives/aazol-laddu.webp", alt: "Spec ad for Aazol gond laddu, 'Ajji was right'" },
  { src: "/portfolio/creatives/clara-fritz-balm.webp", alt: "Spec ad for Clara and Fritz whipped tallow balm" },
  { src: "/portfolio/creatives/poppys-chocolate.webp", alt: "Spec story ad for Poppy's Chocolate" },
  { src: "/portfolio/creatives/mandy-candles.webp", alt: "Spec ad for Mandy and Co sweet-shaped candles" },
  { src: "/portfolio/creatives/mountain-goat-soap.webp", alt: "Spec ad for Mountain Goat Soap, 'soap worth climbing for'" },
  { src: "/portfolio/creatives/pickle-shickle.webp", alt: "Spec ad for Pickle Shickle chutney" },
  { src: "/portfolio/creatives/aazol-story.webp", alt: "Spec story ad for Aazol" },
  { src: "/portfolio/creatives/gatherwise-serum.webp", alt: "Spec ad for Gatherwise 'Calm' serum" },
  { src: "/portfolio/creatives/red-rooster-coffee.webp", alt: "Spec ad for Red Rooster Coffee" },
  { src: "/portfolio/creatives/brownie-company.webp", alt: "Spec ad for the Homemade Brownie Company" },
  { src: "/portfolio/creatives/afternoon-paws.webp", alt: "Spec ad for Afternoon Paws dog biscuits" },
  { src: "/portfolio/creatives/victorian-candle.webp", alt: "Spec ad for Victorian Candle Co" },
  { src: "/portfolio/creatives/origin-sandalwood-soap.webp", alt: "Spec ad for Origin red sandalwood soap" },
  { src: "/portfolio/creatives/whitetail-goat-soap.webp", alt: "Spec ad for Whitetail Lane Farm goat milk soap" }
];

/* ---------- The platform: adsofstupid.com ---------- */

export const PLATFORM = {
  name: "adsofstupid.com",
  url: "https://www.adsofstupid.com",
  img: "/portfolio/work/adsofstupid-home.webp",
  alt: "Ads of Stupid agency website homepage",
  intro: "My agency's website is a small marketing platform I designed and built, then run day to day. It captures leads, tells me where each one came from, alerts me instantly, and lets me publish without a developer.",
  features: [
    { title: "Lead capture to database", body: "Contact and strategy forms save every lead to Postgres, with an admin dashboard to review them." },
    { title: "Source attribution", body: "Each lead carries its UTM tags, referrer and first page. AI answer engines (ChatGPT, Perplexity, Claude, Gemini) are labelled as their own channels." },
    { title: "Instant alerts", body: "New leads trigger an email (Resend) and a WhatsApp message (Interakt) to me, and a WhatsApp confirmation to the lead." },
    { title: "Blog CMS", body: "An admin area to write, edit and publish posts, with FAQ and article schema added automatically." },
    { title: "Tracking", body: "Google Tag Manager and Meta Pixel custom events across the site, so campaigns optimise on real actions." },
    { title: "SEO built in", body: "Structured data (Organization, LocalBusiness, Service, FAQPage, BlogPosting, breadcrumbs), sitemaps and llms.txt for AI search." },
    { title: "Several sites, one app", body: "games.adsofstupid.com and this portfolio are subdomains served by the same codebase." }
  ],
  stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "GSAP", "Postgres"]
};

/* ---------- Claude Code ---------- */

export const CLAUDE_BUILT = [
  {
    name: "ads-of-stupid-motion",
    kind: "Claude Code skill",
    line: "My house motion-design system for Instagram reels, so every video looks like it came from one studio, not from a prompt.",
    points: [
      "Brand tokens, motion primitives and scene grammar for Remotion",
      "A list of banned 'AI tells' and voiceover sync rules",
      "A QC checklist every video must pass before it ships"
    ]
  },
  {
    name: "SEO agent team",
    kind: "4 Claude Code agents",
    line: "A pipeline that runs SEO and landing-page work, with each job on the model that suits it.",
    points: [
      "Design lead and SEO strategist (Opus): keyword map, briefs, final review",
      "Builder and copywriter (Sonnet): code, copy and outreach drafts from published facts only",
      "Data reader (Haiku): Search Console and Semrush summaries, technical checks",
      "I approve every commit, send and sign-up"
    ]
  }
];

export const CLAUDE_USE = [
  "Built and maintain adsofstupid.com, its games subdomain and this portfolio with Claude Code",
  "Pull Search Console, GA4 and Semrush data through Claude in Chrome for weekly SEO reviews",
  "Use installed SEO and Remotion skill packs for audits, schema and video work"
];

export const EDUCATION = {
  degree: "BBA in Marketing",
  school: "Sri Balaji University, Pune",
  dates: "2021 – 2024",
  grade: "CGPA 7.8"
};

export const CERTIFICATIONS = [
  "Google Ads: Search, Display, App and Video",
  "HubSpot Inbound Marketing",
  "Ultimate SEO Training 2024",
  "Google Prompting Essentials"
];
