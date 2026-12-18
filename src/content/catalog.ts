/**
 * Shows, products, franchise tiers, kit, partnership models, sectors, clients, media and roadmap.
 * Anything set to `null` (or an empty list) shows on the site as an orange [placeholder] tag.
 */

/* ───────────────────────── Shows ───────────────────────── */

export type Show = {
  slug: string;
  title: string;
  blurb: string;
  theme: string; // tailwind gradient used until a 3D render is supplied
  image?: string; // 3D render / still, e.g. "/media/shows/underwater-dwarka.jpg"
  tag?: string;
  signature?: boolean; // the four signature darshans called out in the brief
};

export const shows: Show[] = [
  {
    slug: "underwater-dwarka",
    title: "Underwater Dwarka",
    blurb: "Dive beneath the Arabian Sea to witness the submerged golden kingdom of Lord Krishna.",
    theme: "from-[#0b3a5c] via-[#0f6b8a] to-[#e8b04a]",
    tag: "Most popular",
    signature: true,
  },
  {
    slug: "kailash-mansarovar",
    title: "Kailash Mansarovar",
    blurb: "Experience the sacred Himalayan pilgrimage to Mount Kailash and Lake Mansarovar without physical barriers.",
    theme: "from-[#1d2b53] via-[#5b7bb5] to-[#e9eef7]",
    tag: "Signature darshan",
    signature: true,
  },
  {
    slug: "ram-setu",
    title: "Ramsetu",
    blurb: "Witness the epic construction and timeless legacy of the historic Ram Setu.",
    theme: "from-[#3a1d0f] via-[#c2552a] to-[#f3c27a]",
    tag: "Signature darshan",
    signature: true,
  },
  {
    slug: "govardhan-leela",
    title: "Govardhan Leela Darshan",
    blurb: "Immerse yourself in the divine legends of Braj and Shri Krishna's Govardhan Leela.",
    theme: "from-[#123d2a] via-[#3f8a4f] to-[#f0d27a]",
    tag: "Signature darshan",
    signature: true,
  },
  {
    slug: "neelkanth-yatra",
    title: "Neelkanth Yatra",
    blurb: "Embark on a serene spiritual journey dedicated to Lord Shiva.",
    theme: "from-[#0f1638] via-[#2b3f8f] to-[#7fb3d9]",
  },
  {
    slug: "kuldhara",
    title: "Story of Kuldhara",
    blurb: "Step back in time to witness the heritage, architecture and untold story of ancient Kuldhara.",
    theme: "from-[#3b2414] via-[#9a6436] to-[#ead2a4]",
  },
  {
    slug: "vishwaroop-darshan",
    title: "Vishwaroop Darshan",
    blurb: "Behold the Cosmic Form — a visualization of the Vishwaroop described in the scriptures.",
    theme: "from-[#1a0b26] via-[#6a2c8f] to-[#f5a347]",
  },
];

/* ───────────────────────── Products ───────────────────────── */

/** The four core offerings visitors must recognise on landing (brief §1). */
export const offerings = [
  { id: "vr", title: "VR Experiences", body: "40+ spiritual & heritage shows in 360°", href: "/experiences#vr-centers", icon: "Glasses" },
  { id: "centres", title: "Experience Centres", body: "32 centres live across 9 states", href: "/experiences#locator", icon: "MapPinned" },
  { id: "domes", title: "Immersive Domes", body: "360° shared theatres, built in-house", href: "/experiences#domes", icon: "Box" },
  { id: "rooms", title: "3D Rooms", body: "Headset-free projection worlds", href: "/experiences#rooms", icon: "Projector" },
] as const;

export type Product = {
  id: string;
  title: string;
  kicker: string;
  body: string;
  href: string;
  /** "How it looks in real life" walkthrough (brief §3). */
  walkthrough: string[];
  image: string | null; // real photo of the setup
  video: string | null; // demo video: YouTube link or /media/*.mp4
};

export const productPillars: Product[] = [
  {
    id: "vr-centers",
    title: "VR Setups",
    kicker: "Designed & delivered in-house",
    body: "Personal, motion-assisted VR stations: Meta VR headsets on 360° moving chairs, inside a branded booth built for your venue.",
    href: "/experiences#vr-centers",
    walkthrough: [
      "A branded booth with 2, 4 or 7 motion chairs, sized to the venue",
      "Each visitor wears a sanitised Meta VR headset",
      "Chairs rotate and move in sync with the film",
      "Shows play from the Divyanubhuti app, so there is no setup per session",
    ],
    image: null,
    video: null,
  },
  {
    id: "domes",
    title: "VR Domes",
    kicker: "360° shared theatres",
    body: "Geodesic and projection domes engineered and manufactured in-house, paired with custom 360-degree storytelling for groups.",
    href: "/experiences#domes",
    walkthrough: [
      "A free-standing geodesic dome, indoors or outdoors",
      "Calibrated multi-projector rig covers the full 360° surface",
      "Acoustic screen and surround sound for a shared audience",
      "Runs Divyanubhuti dome films or a custom film for the site",
    ],
    image: null,
    video: null,
  },
  {
    id: "rooms",
    title: "3D Rooms",
    kicker: "Headset-free",
    body: "Multi-wall projection rooms and monument projection mapping that turn walls, floors and façades into living historical realms.",
    href: "/experiences#rooms",
    walkthrough: [
      "Walls and floor of an enclosed room become one continuous image",
      "Groups walk in together, with no headsets needed",
      "Spatial audio places sound around the audience",
      "The same technology maps light-and-sound shows onto temples and forts",
    ],
    image: null,
    video: null,
  },
];

/* ───────────────────────── Franchise tiers ───────────────────────── */

export type Tier = {
  id: string;
  name: string;
  price: number; // INR
  headsets: number;
  chairs: number;
  fit: string;
  highlight?: boolean;
  /** Minimum floor space. null → placeholder until the franchise team confirms. */
  space: string | null;
};

export const tiers: Tier[] = [
  { id: "starter", name: "Starter Plan", price: 200000, headsets: 2, chairs: 2, space: "10 × 8 sq. ft.", fit: "Compact retail spaces, restaurants, cafés and boutique high-street outlets." },
  { id: "growth", name: "Growth Plan", price: 300000, headsets: 4, chairs: 4, space: null, fit: "Shopping malls, mid-sized tourist destinations and high-footfall commercial hubs.", highlight: true },
  { id: "scale", name: "Scale Plan", price: 500000, headsets: 7, chairs: 7, space: null, fit: "Major pilgrimage centres, flagship tourism hubs, theme parks and large entertainment zones." },
];

export const franchiseKit = [
  { title: "Hardware & motion seating", body: "Latest Meta series VR headsets with custom ergonomic moving chairs that sync physical motion with the visuals.", icon: "Glasses" },
  { title: "Station structural design", body: "Architectural and structural booth design tailored to your venue footprint for maximum visual pull.", icon: "DraftingCompass" },
  { title: "Divyanubhuti VR app", body: "Official app on the Meta store for secure show playback and device control. Auto-updates.", icon: "AppWindow" },
  { title: "CRM & live tracking app", body: "Real-time mobile and web dashboard for daily ticket sales, show counts and revenue.", icon: "ChartLine" },
  { title: "Content refresh every 3–4 months", body: "New spiritual and historical releases, plus festive editions, to keep repeat visitors coming.", icon: "RefreshCw" },
  { title: "Complete brand kit", body: "Staff uniforms, show menu cards, staff ID cards, pamphlets and standee / banner print files.", icon: "Shirt" },
  { title: "Marketing & operations support", body: "Staff onboarding and training, launch marketing guidance and ongoing operational backend help.", icon: "Megaphone" },
  { title: "In-house hardware service", body: "Priority diagnostics, spare parts and preventive maintenance from our own Meta VR Technical Service Center.", icon: "Wrench" },
  { title: "2 years free VR service", body: "Included with every franchise model, along with ready-to-run films and CCTV & lens-care essentials.", icon: "ShieldCheck" },
];

/* ───────────────────────── Partnership models ───────────────────────── */

export const partnershipModels = [
  {
    id: "tender",
    title: "Custom Projects & Tenders",
    body: "End-to-end execution for government tourism departments, museums, smart-city initiatives and corporate brands — bespoke VR, Immersive Dome or 3D Projection Mapping installations via project contracts or tenders.",
    cta: "See collaboration details",
    href: "/collaboration",
    team: "Enterprise Projects Team",
    icon: "FileText",
  },
  {
    id: "jv",
    title: "Joint Ventures",
    body: "Strategic revenue-sharing partnerships for large business houses and institutional operators.",
    rule: "Eligibility: minimum 5 locations committed together.",
    cta: "Apply for joint venture (5+ locations)",
    href: "#apply-jv",
    team: "Strategic JV Desk",
    icon: "Handshake",
  },
  {
    id: "location",
    title: "Location Partners",
    body: "For mall developers, temple trusts, heritage sites and landlords offering space. If your site qualifies as a premium, high-footfall location, Divyanubhuti invests and sets up the centre directly.",
    cta: "Propose a premium location",
    href: "#apply-location",
    team: "Expansion & Real Estate Team",
    icon: "Building2",
  },
  {
    id: "distribution",
    title: "Distribution Ship",
    body: "Prefer distributing Divyanubhuti experiences in a region rather than running a single franchise? Become a distribution partner.",
    cta: "See distribution ship",
    href: "/distribution",
    team: "Franchise Sales",
    icon: "Network",
  },
] as const;

/** How a Joint Venture works — shown as an icon flow (brief §7). */
export const jvSteps = [
  { icon: "Building2", title: "Commit 5+ locations", body: "A business house or institution brings five or more sites together." },
  { icon: "ClipboardCheck", title: "Joint site review", body: "Our expansion team checks footfall, visibility and space at every site." },
  { icon: "Handshake", title: "Revenue-share agreement", body: "Investment, roles and revenue share are agreed in one JV contract." },
  { icon: "Hammer", title: "Rollout & launch", body: "Divyanubhuti designs, installs and trains staff at each location." },
  { icon: "ChartLine", title: "Shared growth", body: "Both partners track every centre live and share the revenue." },
];

/* ───────────────────────── Start a centre (brief §9) ───────────────────────── */

export type StartStep = { icon: string; title: string; body: string; time: string | null };

/** `time` = typical duration for that step. null → placeholder until the franchise team confirms. */
export const startSteps: StartStep[] = [
  { icon: "MapPin", title: "Find a busy place", body: "Pick a high-visibility spot with a steady flow of tourists, devotees or shoppers. Check it against the eligibility list.", time: null },
  { icon: "FileCheck", title: "Get permission for the space", body: "Secure written permission from the property owner, trust or authority to run a centre there.", time: null },
  { icon: "Send", title: "Apply online", body: "Submit the franchise application with your location, space and preferred plan. Our franchise team replies with a reference ID.", time: null },
  { icon: "ClipboardCheck", title: "Location review & approval", body: "We review footfall, visibility and space, and may request photos or a site visit before approving the location.", time: null },
  { icon: "FilePen", title: "Choose a plan & sign the agreement", body: "Pick the Starter, Growth or Scale plan and sign the franchise agreement. See the agreement basics before you apply.", time: null },
  { icon: "DraftingCompass", title: "Booth design & kit dispatch", body: "We design the booth for your footprint and dispatch headsets, motion chairs and the full brand kit.", time: null },
  { icon: "GraduationCap", title: "Installation & staff training", body: "Our team installs the setup and trains your staff on shows, hygiene SOPs and the CRM app.", time: null },
  { icon: "PartyPopper", title: "Centre goes live", body: "Launch with marketing support. Content refreshes every 3–4 months and hardware is covered for 2 years.", time: null },
];

/* ───────────────────────── Sectors (brief §8) ───────────────────────── */

export type Sector = {
  id: string;
  title: string;
  label: string; // used in the collaboration form
  metric: string;
  tagline: string;
  icon: string;
  theme: string; // gradient used until a photo is supplied
  image: string | null; // e.g. temple photo for Temples
  guide: {
    intro: string;
    siteTypes: string[];
    /** Extra guidance block (eligibility, placement, locations…). */
    sections: { title: string; points: string[] }[];
    apply: string[];
  };
};

export const sectors: Sector[] = [
  {
    id: "tourism",
    title: "Tourism Sites",
    label: "Tourism Site",
    metric: "₹10 Lakh+ / month",
    tagline: "Our strongest-performing category: visitors already came for the story.",
    icon: "Landmark",
    theme: "from-[#3b2414] via-[#9a6436] to-[#f3c27a]",
    image: null,
    guide: {
      intro: "Tourists arrive curious about the place's history. A Divyanubhuti centre lets them see the legend behind it in a few minutes, which is why tourism centres deliver our best returns.",
      siteTypes: ["Heritage sites", "Forts & palaces", "Hill stations", "Theme parks", "Museums", "Lakes & ropeways"],
      sections: [
        { title: "What makes a site work", points: ["Steady tourist flow through the year, with peak seasons", "A spot on the main visitor path: entry, exit or ticket area", "A local legend or history that can become a show"] },
        { title: "Partnership approach", points: ["Franchise: you run the centre on the site", "Location partner: the site owner offers space; Divyanubhuti may invest directly", "Tender: tourism departments can commission a dome or projection show"] },
      ],
      apply: ["Share the site name, location and approximate daily footfall", "Get permission from the site authority, or let us approach them together", "Our team reviews the site and proposes the right plan"],
    },
  },
  {
    id: "fnb",
    title: "Food & Restaurant Chains",
    label: "Food & Restaurant Chain",
    metric: "₹6.8 Lakh+ / month",
    tagline: "Turn waiting time for a table or order into ticket revenue.",
    icon: "UtensilsCrossed",
    theme: "from-[#5c1f0b] via-[#c2552a] to-[#f5c16c]",
    image: null,
    guide: {
      intro: "Families waiting for a table or an order are the ideal audience for a short, memorable show. The setup earns on its own while increasing time spent at the venue.",
      siteTypes: ["Food courts", "Highway food plazas", "QSR chains", "Family restaurants", "Dhabas & heritage restaurants"],
      sections: [
        { title: "Eligibility", points: ["1,000+ daily footfall at the outlet", "Space near the waiting area or entrance", "Open long hours, including weekends and holidays"] },
        { title: "Setup model", points: ["Revenue-share model with the restaurant or chain", "Starter or Growth plan fits most outlets", "Multi-outlet chains can roll out across locations"] },
      ],
      apply: ["Share outlet locations and average daily footfall", "Confirm the space available near the waiting area", "We propose a revenue-share plan per outlet"],
    },
  },
  {
    id: "railways",
    title: "Railway Stations",
    label: "Railway Station",
    metric: "₹10 Lakh+ / month",
    tagline: "Passengers have time to spare and want something worth doing.",
    icon: "TrainFront",
    theme: "from-[#0f1638] via-[#2b3f8f] to-[#7fb3d9]",
    image: null,
    guide: {
      intro: "Major stations combine huge footfall with long waiting times. A centre turns those hours into a cultural and spiritual experience, especially at stations serving pilgrimage and tourist towns.",
      siteTypes: ["Major junctions & terminals", "Stations serving pilgrimage towns", "Stations serving tourist cities", "Redeveloped stations with retail zones"],
      sections: [
        { title: "Which stations work best", points: ["High passenger footfall with long dwell times", "Stations on pilgrimage and tourist routes", "Stations with commercial or retail space allotted"] },
        { title: "Where to position the setup", points: ["Executive and waiting lounges", "Entry and concourse areas with clear visibility", "Near food courts inside the station"] },
      ],
      apply: ["Identify the station and the space category available", "Station space is allotted through railway licensing or tenders; we help with the application", "We plan the booth and install once space is allotted"],
    },
  },
  {
    id: "malls",
    title: "Shopping Malls",
    label: "Shopping Mall",
    metric: "₹6.8 Lakh+ / month",
    tagline: "A family entertainment anchor that drives weekend footfall.",
    icon: "ShoppingBag",
    theme: "from-[#2E1A38] via-[#7A5690] to-[#f3c27a]",
    image: null,
    guide: {
      intro: "Malls want reasons for families to visit and stay longer. An immersive cultural attraction adds dwell time and works well alongside gaming zones and multiplexes.",
      siteTypes: ["Main atrium", "Gaming / entertainment zone", "Near the multiplex", "Near the food court"],
      sections: [
        { title: "Best spots", points: ["The main atrium, for maximum visibility", "Next to the multiplex or gaming zone", "Food-court edge, where families wait"] },
        { title: "Leasing", points: ["Kiosk or inline space on lease or revenue share", "Growth plan suits most mall footprints", "Mall developers can join as location partners"] },
      ],
      apply: ["Share the mall name, city and the space you are considering", "Get a lease or kiosk approval from mall management", "We design the booth to the mall's fit-out rules"],
    },
  },
  {
    id: "snow",
    title: "Snow Cities",
    label: "Snow City / Snow Park",
    metric: "₹6.8 Lakh+ to ₹10 Lakh+ / month",
    tagline: "An add-on attraction for visitors who came for a day out.",
    icon: "Snowflake",
    theme: "from-[#0b3a5c] via-[#5b7bb5] to-[#e9eef7]",
    image: null,
    guide: {
      intro: "Snow cities and snow parks draw families and groups looking for a full day out. A VR or dome experience adds a high-margin attraction to the ticket, all year round. Divyanubhuti already runs a centre at a Bengaluru snow park.",
      siteTypes: ["Indoor snow parks", "Snow cities inside malls", "Snow zones in amusement parks", "Hill-station snow attractions"],
      sections: [
        { title: "Where snow cities operate", points: ["Indoor snow parks operate in metros such as Bengaluru, Mumbai, Hyderabad, Chennai, Ahmedabad and the Delhi NCR", "Seasonal snow destinations in Himachal Pradesh and Jammu & Kashmir", "Our live snow-park centre: Bengaluru, Karnataka"] },
        { title: "Corporate & business partnerships", points: ["Operator partnerships with snow-park companies", "Add-on ticket bundles with the snow-park entry", "Multi-city rollouts with one operator"] },
      ],
      apply: ["Tell us the snow city or operator you represent", "Share visitor numbers and the space available", "We propose an add-on or bundle model"],
    },
  },
  {
    id: "temples",
    title: "Temples & Trusts",
    label: "Temple Trust",
    metric: "₹10 Lakh+ / month",
    tagline: "A sacred darshan extension, presented with full sanctity.",
    icon: "Flame",
    theme: "from-[#5c1f0b] via-[#a93b0d] to-[#e8b04a]",
    image: null,
    guide: {
      intro: "Devotees can experience the temple's history, legends and sanctum stories that are hard to see in person. Every film is researched with scholars and presented with full respect for the deity and tradition.",
      siteTypes: ["Temple premises", "Temple corridors", "Spaces adjacent to temples", "Pilgrimage towns", "Jyotirlinga & Shakti Peeth sites"],
      sections: [
        { title: "Approach for temple trusts", points: ["We present a proposal to the trust covering content, sanctity and revenue", "A custom film on the temple's own legend can be produced", "Setups can sit in corridors, waiting halls or adjacent spaces"] },
        { title: "Business potential", points: ["Very high daily devotee footfall", "Peaks on festivals and auspicious days", "Revenue share supports the trust's own activities"] },
      ],
      apply: ["Trust members or authorised representatives can apply directly", "Share the temple name, location and the spaces available", "We prepare a formal trust proposal"],
    },
  },
];

/* ───────────────────────── Clients ───────────────────────── */

/** Client logo wall. Add `logo: "/clients/xyz.svg"` once logo files are approved for use. */
export const clients: { name: string; logo?: string }[] = [
  { name: "Savani Heritage" },
  { name: "Gujarat Tourism" },
  { name: "Rajasthan Tourism" },
  { name: "Chokhi Dhani" },
  { name: "Saras Parlour" },
];

/* ───────────────────────── Media (brief §2) ───────────────────────── */

export type Photo = { src: string; caption: string };
export type Video = { title: string; url: string; poster?: string; kind: "experience" | "testimonial" | "demo" };

/** Real photographs of Divyanubhuti centres. Put files in /public/media/centres/. */
export const centrePhotos: Photo[] = [];

/** Clickable videos: visitors experiencing a show, and video testimonials. YouTube links or /media/*.mp4. */
export const videos: Video[] = [];

/* ───────────────────────── Testimonials ───────────────────────── */

/**
 * Testimonials — intentionally EMPTY placeholders. Only publish real, verified quotes with the person's consent.
 */
export type Testimonial = { name: string; city: string; quote: string; show?: string; rating?: number; role?: string; videoUrl?: string };
export const visitorTestimonials: Testimonial[] = [];
export const partnerTestimonials: Testimonial[] = [];

/* ───────────────────────── Upcoming (brief §11) ───────────────────────── */

export type Upcoming = { kind: "Project" | "New content" | "New product"; title: string; body: string; when: string | null };

export const upcoming: Upcoming[] = [
  { kind: "Project", title: "Gujarat master franchise", body: "20+ immersive stations across Gujarat with Savani Heritage Pvt. Ltd., the team behind 800+ temple & heritage restoration projects.", when: null },
  { kind: "New product", title: "Spiritual Dome", body: "A travelling 360° dome where 30 people take a sacred journey together, no headsets needed.", when: "In development" },
  { kind: "New product", title: "Immersive Darshan Room", body: "A 10-minute wall-and-floor darshan for 6–8 people, inside our VR centres.", when: "In development" },
  { kind: "New product", title: "AntarYatra", body: "The Chakra Dhyana Dome: a 25-minute guided journey through the seven chakras.", when: "In development" },
  { kind: "New content", title: "Festive editions", body: "Special releases for Mahashivratri, Janmashtami, Navratri and Diwali.", when: "Every festival season" },
  { kind: "New content", title: "Seasonal show refresh", body: "Every centre gets new spiritual and heritage shows every 3–4 months.", when: "Every 3–4 months" },
];

/* ───────────────────────── About (brief §5) ───────────────────────── */

export const foundation = {
  vision: "To unite ancient wisdom, sacred heritage and modern immersive technology, and build an international network of Divyanubhuti Experience Centres — each one an experience centre, a content distribution hub and a revenue-generating unit. Centralised content, decentralised global distribution.",
  goal: "To take immersive spiritual and heritage visualization to every major destination: from 32 centres in 9 states today, to a nationwide network across tourism sites, temples, stations, malls and snow cities, and then to the world.",
  mission: "To re-conserve India's and the world's spiritual and historical heritage through research. Every film is developed with historians, scholars and our research team, so sacred stories are presented accurately and with full sanctity, and anyone can experience them regardless of distance, age or ability.",
};

export const journey = [
  { step: "The spark", title: "A vision to make the sacred accessible", body: "Born from a single idea: let anyone see holy places and ancient stories they could otherwise only hear about — regardless of distance, age or ability." },
  { step: "Flagship", title: "Jaisalmer becomes the benchmark", body: "Three live stations at Jaisalmer Fort, Kuldhara and Gadisar Lake proved the model inside one heritage city." },
  { step: "Expansion", title: "32 centres across 9 states", body: "Forts, temples, ropeways, museums, aquariums, snow parks and hospitality landmarks — from Rajasthan to Jharkhand." },
  { step: "Next", title: "Gujarat master franchise · 20+ stations planned", body: "With Savani Heritage Pvt. Ltd. — 800+ temple & heritage restoration projects — we are scaling across Gujarat." },
];

export const panchatatva = ["Deep Research", "Heritage & History", "Visualization", "Technology", "Spiritual Awakening"];

/* ───────────────────────── ROI ───────────────────────── */

/** ROI calculator defaults — confirm with the franchise team before launch. */
export const roiDefaults = {
  dailyVisitors: 60,
  ticketPrice: 150,
  operatingDays: 30,
  monthlyOpex: 45000, // rent + staff + utilities (assumption)
  royaltyPct: 10, // ASSUMPTION — PRD says "nominal percentage"; replace with the real figure
  showMinutes: 12, // show + changeover, used for seat capacity check
  hoursPerDay: 10,
};

/* ───────────────────────── New products (in development) ───────────────────────── */
/* From the AntarYatra, Spiritual Dome and Immersive Darshan Room decks. No prices, budgets or projections on the site. */

export type NewProduct = {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  summary: string;
  image: string;
  gallery: { src: string; caption: string }[];
  stats: { value: string; label: string }[];
  highlights: { icon: string; title: string; body: string }[];
  journeys?: string[];
  places?: string[];
  flowTitle: string;
  flow: { title: string; body: string }[];
  tech: { title: string; body: string }[];
  space: { label: string; value: string }[];
  notes: string[];
};

export const chakras = [
  { name: "Muladhara", place: "Base of spine", see: "Earth, yellow square", hear: "Laṁ", act: "Feel grounded" },
  { name: "Svadhishthana", place: "Lower abdomen", see: "Water, white crescent", hear: "Vaṁ", act: "Breathe and flow" },
  { name: "Manipura", place: "Navel", see: "Fire, red triangle", hear: "Raṁ", act: "Feel the inner sun" },
  { name: "Anahata", place: "Heart", see: "Air, hexagram", hear: "Yaṁ", act: "Hand on heart" },
  { name: "Vishuddha", place: "Throat", see: "Space, white circle", hear: "Haṁ", act: "Gentle humming" },
  { name: "Ajna", place: "Between the eyebrows", see: "One point of light", hear: "Oṁ", act: "Focus there" },
  { name: "Sahasrara", place: "Crown", see: "Thousand-petal lotus", hear: "Silence", act: "Just rest" },
];

export const newProducts: NewProduct[] = [
  {
    id: "spiritual-dome",
    name: "Spiritual Dome",
    subtitle: "Sacred journeys for everyone, together",
    tagline: "One dome. Thirty people. One sacred journey.",
    summary: "A 360° dome where 30 people watch a sacred journey together, all around them. No headsets, so elders and children sit comfortably side by side. The dome travels to melas, schools and temple towns.",
    image: "/media/products/spiritual-dome.jpg",
    gallery: [
      { src: "/media/products/spiritual-dome-inside.jpg", caption: "Inside: 30 people seated, the journey all over the dome" },
      { src: "/media/products/spiritual-dome-outdoor.jpg", caption: "One dome, many places: melas, schools and temple towns" },
    ],
    stats: [
      { value: "30", label: "people watch together" },
      { value: "20", label: "minute sacred journey" },
      { value: "0", label: "headsets needed" },
    ],
    highlights: [
      { icon: "Users", title: "For everyone", body: "Families, elders and children experience it together, seated on cushions and bean bags." },
      { icon: "Truck", title: "Travels to you", body: "One dome that moves between centres, temple towns, schools, melas and events." },
      { icon: "Film", title: "From our own library", body: "Divyanubhuti's 360° films, converted for the full dome." },
    ],
    journeys: ["Kailash Mansarovar", "Underwater Bhet Dwarka", "Ram Setu", "Vishwaroop"],
    places: ["Our centres", "Temple towns", "Schools", "Melas & festivals", "Hotels & events"],
    flowTitle: "What happens inside",
    flow: [
      { title: "Queue", body: "Book, wait, footwear outside" },
      { title: "Enter", body: "30 people, one batch" },
      { title: "Sit", body: "Cushions and bean bags" },
      { title: "Welcome", body: "Where are we going?" },
      { title: "Journey", body: "The 20-minute show" },
      { title: "Darshan", body: "The big moment" },
      { title: "Reflect", body: "Story and silence" },
      { title: "Exit", body: "Photo outside" },
    ],
    tech: [
      { title: "Dome film", body: "Our 360° film, converted for the dome" },
      { title: "Media server", body: "Plays film, sound and lights together" },
      { title: "Laser + mirror", body: "One bright projector; a mirror spreads the image over the whole dome" },
      { title: "Surround sound", body: "Sound all around, soft and clear" },
      { title: "Cool and safe", body: "AC, blower backup and operator control" },
    ],
    space: [
      { label: "Dome", value: "7–8 m, 30 seats" },
      { label: "Floor", value: "About 25 × 25 ft clear" },
      { label: "Ceiling (indoors)", value: "14–15 ft" },
      { label: "Also needed", value: "Queue, footwear, control and storage area" },
      { label: "Outdoors", value: "Flat ground, anchoring, shade, power, fencing" },
    ],
    notes: ["Two shows every hour", "Fire certificate, two exits and blower backup", "AC, crowd control and no strobe lights"],
  },
  {
    id: "darshan-room",
    name: "Immersive Darshan Room",
    subtitle: "Sacred journeys, together",
    tagline: "A small dark room. A sacred journey fills the wall and floor.",
    summary: "6–8 people sit together while a 10-minute sacred journey fills the wall and the floor around them. No headsets, nothing to clean or charge, and it fits inside an existing Divyanubhuti VR centre.",
    image: "/media/products/darshan-room.jpg",
    gallery: [
      { src: "/media/products/darshan-room-inside.jpg", caption: "Wall and floor become one picture" },
      { src: "/media/products/darshan-room-journeys.jpg", caption: "Four sacred journeys: Bhet Dwarka, Kailash Mansarovar, Ram Setu, Vishwaroop" },
      { src: "/media/products/darshan-room-family.jpg", caption: "Children, parents and elders, side by side" },
    ],
    stats: [
      { value: "6–8", label: "people together" },
      { value: "10", label: "minutes per show" },
      { value: "0", label: "headsets needed" },
    ],
    highlights: [
      { icon: "Users", title: "Whole family", body: "Children, parents and elders watch side by side. No one is left outside the experience." },
      { icon: "Sparkles", title: "No headsets", body: "Nothing to clean, break, charge or lose." },
      { icon: "Building2", title: "Easy add-on", body: "Fits inside an existing VR centre." },
      { icon: "Ticket", title: "Combo visit", body: "A VR show and the darshan room in one visit." },
    ],
    journeys: ["Bhet Dwarka — underwater city", "Kailash Mansarovar — sacred mountain and lake", "Ram Setu — bridge across the ocean", "Vishwaroop — the cosmic form"],
    flowTitle: "10 minutes inside",
    flow: [
      { title: "Enter and sit", body: "Benches and cushions" },
      { title: "Lights dim", body: "The room goes quiet" },
      { title: "Map and invocation", body: "Where are we going?" },
      { title: "The journey", body: "Wall and floor come alive" },
      { title: "Darshan moment", body: "Bell, light, stillness" },
      { title: "Story", body: "Meaning in simple words" },
      { title: "Lights up", body: "Reflect and exit" },
    ],
    tech: [
      { title: "360° film", body: "From our library" },
      { title: "Media PC", body: "Converts and maps the view" },
      { title: "Short-throw laser projector", body: "Ceiling mounted" },
      { title: "Surround sound", body: "Narration, music and bell" },
      { title: "Aroma and soft fog", body: "Optional. Gentle, never heavy" },
      { title: "One-button control", body: "The operator presses play. That is all" },
    ],
    space: [
      { label: "Room", value: "10 × 12 ft, one small room" },
      { label: "Ceiling", value: "9 ft or more" },
      { label: "Wall", value: "Smooth, matte" },
      { label: "Light", value: "Full blackout" },
      { label: "Comfort", value: "AC + ventilation" },
      { label: "Outside", value: "Queue + ticket point" },
    ],
    notes: ["Step-free entry and wheelchair space", "Seating choice, captions, emergency light and exit", "No strobe lights; next group enters in 5 minutes"],
  },
  {
    id: "antaryatra",
    name: "AntarYatra",
    subtitle: "The Chakra Dhyana Dome",
    tagline: "A guided inner journey through the seven chakras.",
    summary: "10 people lie on mats inside a dome for a 25-minute guided journey through the 7 chakras, from the base of the spine to the crown. Visuals, sound, mantra, breath and gentle vibration, with a facilitator guiding every step live.",
    image: "/media/products/antaryatra-dome.jpg",
    gallery: [
      { src: "/media/products/antaryatra-meditation.jpg", caption: "Focus the mind, breathe slowly, chant the mantra" },
    ],
    stats: [
      { value: "10", label: "people on mats" },
      { value: "25", label: "minute guided journey" },
      { value: "7", label: "chakras, bottom to top" },
    ],
    highlights: [
      { icon: "Eye", title: "See", body: "Each chakra's lotus and symbol, projected above you." },
      { icon: "Music", title: "Hear", body: "Sound and the chakra's mantra, with silence at the crown." },
      { icon: "Wind", title: "Breathe & feel", body: "Slow breath and gentle vibration, guided live by a facilitator." },
    ],
    flowTitle: "Inside: 25 minutes",
    flow: [
      { title: "Enter", body: "Step into the dome" },
      { title: "Lie down", body: "10 mats in a circle" },
      { title: "Breathe", body: "Settle the breath" },
      { title: "7 chakras", body: "Bottom to top, about 3 minutes each" },
      { title: "Silence", body: "Rest at the crown" },
      { title: "Open eyes", body: "Slowly return" },
      { title: "Exit calm", body: "Carry the stillness" },
    ],
    tech: [
      { title: "Each chakra, one formula", body: "Focus on the place, see the lotus, slow breath, chant the mantra, feel the vibration, silence" },
      { title: "Chakra light above", body: "Projector and mirror fill the dome ceiling" },
      { title: "Speakers", body: "Sound and mantra all around" },
      { title: "Soft light", body: "A calm, warm space" },
    ],
    space: [
      { label: "Dome", value: "6 m" },
      { label: "Floor", value: "20 × 20 ft" },
      { label: "Ceiling", value: "10–12 ft" },
      { label: "Inside", value: "10 mats + facilitator" },
      { label: "Also needed", value: "Entry, 2 exits, control, AC, blower" },
    ],
    notes: ["Chakras are a yoga meditation tradition, not physical organs", "This is a meditation experience, not a medical treatment"],
  },
];
