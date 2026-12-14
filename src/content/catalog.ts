/** Shows, products, franchise tiers, kit, partnership models, sectors, clients. */

export type Show = {
  slug: string;
  title: string;
  blurb: string;
  theme: string; // tailwind gradient classes for the artwork panel (swap for `image` when stills are ready)
  image?: string;
  tag?: string;
};

export const shows: Show[] = [
  {
    slug: "underwater-dwarka",
    title: "Underwater Dwarka",
    blurb: "Dive beneath the Arabian Sea to witness the submerged golden kingdom of Lord Krishna.",
    theme: "from-[#0b3a5c] via-[#0f6b8a] to-[#e8b04a]",
    tag: "Most popular",
  },
  {
    slug: "kailash-mansarovar",
    title: "Kailash Mansarovar Yatra",
    blurb: "Experience the sacred Himalayan pilgrimage to Mount Kailash and Lake Mansarovar without physical barriers.",
    theme: "from-[#1d2b53] via-[#5b7bb5] to-[#e9eef7]",
    tag: "Flagship",
  },
  {
    slug: "ram-setu",
    title: "Shri Ram Setu",
    blurb: "Witness the epic construction and timeless legacy of the historic Ram Setu.",
    theme: "from-[#3a1d0f] via-[#c2552a] to-[#f3c27a]",
    tag: "Flagship",
  },
  {
    slug: "govardhan-leela",
    title: "Govardhan Leela Darshan",
    blurb: "Immerse yourself in the divine legends of Braj and Shri Krishna's Govardhan Leela.",
    theme: "from-[#123d2a] via-[#3f8a4f] to-[#f0d27a]",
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

export const productPillars = [
  {
    id: "vr-centers",
    title: "VR Experience Centers",
    kicker: "B2C & Franchise",
    body: "Personal, motion-assisted VR journeys featuring 40+ spiritual and historical shows on Meta VR headsets and 360° moving chairs.",
    href: "/experiences#vr-centers",
  },
  {
    id: "domes",
    title: "Immersive Domes",
    kicker: "360° theatres",
    body: "In-house manufactured geodesic and projection domes paired with custom 360-degree storytelling.",
    href: "/experiences#domes",
  },
  {
    id: "rooms",
    title: "3D Immersive Rooms & Projection Mapping",
    kicker: "Headset-free",
    body: "Multi-wall projection environments and monument light-and-sound mapping for groups and heritage sites.",
    href: "/experiences#rooms",
  },
];

export type Tier = {
  id: string;
  name: string;
  price: number; // INR
  headsets: number;
  chairs: number;
  fit: string;
  highlight?: boolean;
};

export const tiers: Tier[] = [
  { id: "starter", name: "Starter Plan", price: 200000, headsets: 2, chairs: 2, fit: "Compact retail spaces, restaurants, cafés and boutique high-street outlets." },
  { id: "growth", name: "Growth Plan", price: 300000, headsets: 4, chairs: 4, fit: "Shopping malls, mid-sized tourist destinations and high-footfall commercial hubs.", highlight: true },
  { id: "scale", name: "Scale Plan", price: 500000, headsets: 7, chairs: 7, fit: "Major pilgrimage centres, flagship tourism hubs, theme parks and large entertainment zones." },
];

export const franchiseKit = [
  { title: "Hardware & motion seating", body: "Latest Meta series VR headsets with custom ergonomic moving chairs that sync physical motion with the visuals." },
  { title: "Station structural design", body: "Architectural and structural booth design tailored to your venue footprint for maximum visual pull." },
  { title: "Divyanubhuti VR app", body: "Official app on the Meta store for secure show playback and device control. Auto-updates." },
  { title: "CRM & live tracking app", body: "Real-time mobile and web dashboard for daily ticket sales, show counts and revenue." },
  { title: "Content refresh every 3–4 months", body: "New spiritual and historical releases, plus festive editions, to keep repeat visitors coming." },
  { title: "Complete brand kit", body: "Staff uniforms, show menu cards, staff ID cards, pamphlets and standee / banner print files." },
  { title: "Marketing & operations support", body: "Staff onboarding and training, launch marketing guidance and ongoing operational backend help." },
  { title: "In-house hardware service", body: "Priority diagnostics, spare parts and preventive maintenance from our own Meta VR Technical Service Center." },
  { title: "2 years free VR service", body: "Included with every franchise model, along with ready-to-run films and CCTV & lens-care essentials." },
];

export const partnershipModels = [
  {
    id: "tender",
    title: "Custom Projects & Tenders",
    body: "End-to-end execution for government tourism departments, museums, smart-city initiatives and corporate brands — bespoke VR, Immersive Dome or 3D Projection Mapping installations via project contracts or tenders.",
    cta: "Submit project / tender inquiry",
    category: "tender",
    team: "Enterprise Projects Team",
  },
  {
    id: "jv",
    title: "Joint Ventures",
    body: "Strategic revenue-sharing partnerships for large business houses and institutional operators.",
    rule: "Eligibility: minimum 5 locations committed together.",
    cta: "Apply for joint venture (5+ locations)",
    category: "jv",
    team: "Strategic JV Desk",
  },
  {
    id: "location",
    title: "Location Partners",
    body: "For mall developers, temple trusts, heritage sites and landlords offering space. If your site qualifies as a premium, high-footfall location, Divyanubhuti invests and sets up the centre directly.",
    cta: "Propose a premium location",
    category: "location",
    team: "Expansion & Real Estate Team",
  },
] as const;

export type Sector = {
  id: string;
  title: string;
  label: string;
  value: string;
  body: string;
  metric?: string;
  cta: string;
  icon: string;
};

export const sectors: Sector[] = [
  { id: "tourism", title: "Tourism Sites", label: "Tourism Site", value: "Flagship revenue vertical", metric: "₹10 Lakh+ / month per centre", body: "Centres at major tourist destinations consistently deliver our strongest returns.", cta: "Partner in Tourism", icon: "Landmark" },
  { id: "fnb", title: "Food & Restaurant Chains", label: "Food & Restaurant Chain", value: "Waiting-time monetization", metric: "₹6–8 Lakh / month", body: "Engages families waiting for tables or orders at high-traffic restaurants and food courts.", cta: "Partner in F&B Chains", icon: "UtensilsCrossed" },
  { id: "railways", title: "Railway Stations", label: "Railway Station", value: "Transit experience hub", body: "Turns passenger waiting hours at major terminals into a memorable cultural and spiritual journey.", cta: "Partner in Transit / Railways", icon: "TrainFront" },
  { id: "malls", title: "Shopping Malls", label: "Shopping Mall", value: "Family entertainment anchor", body: "Drives weekend footfall and increases dwell time with an immersive cultural attraction.", cta: "Partner in Malls", icon: "ShoppingBag" },
  { id: "parks", title: "Snow City, Water & Theme Parks", label: "Theme / Water Park", value: "High-margin add-on attraction", body: "An all-weather indoor VR or dome experience that complements amusement and adventure venues.", cta: "Partner in Theme Parks", icon: "FerrisWheel" },
  { id: "temples", title: "Temples & Temple Trusts", label: "Temple Trust", value: "Sacred darshan extension", body: "Showcase temple history, legends and inaccessible sanctum experiences with full sanctity.", cta: "Collaborate for Temples", icon: "Flame" },
  { id: "hotels", title: "Hotels & Resorts", label: "Hotel / Resort", value: "Premium guest amenity", body: "Curated in-property cultural experiences for destination resorts and heritage hotels.", cta: "Partner in Hospitality", icon: "BedDouble" },
  { id: "beaches", title: "Beaches & Recreational Sites", label: "Beach / Recreational Site", value: "Leisure destination magnet", body: "Captures holiday crowds at waterfronts, promenades and recreational zones.", cta: "Partner in Recreation", icon: "Waves" },
];

/** Client logo wall. Add `logo: "/clients/xyz.svg"` once logo files are approved; until then a wordmark tile is shown. */
export const clients: { name: string; logo?: string }[] = [
  { name: "Savani Heritage" },
  { name: "Gujarat Tourism" },
  { name: "Rajasthan Tourism" },
  { name: "Chokhi Dhani" },
  { name: "Saras Parlour" },
];

/**
 * Testimonials — intentionally EMPTY placeholders. Only publish real, verified quotes with the person's consent.
 * Shape: { name, city, show?, rating?, quote, role? }
 */
export type Testimonial = { name: string; city: string; quote: string; show?: string; rating?: number; role?: string; videoUrl?: string };
export const visitorTestimonials: Testimonial[] = [];
export const partnerTestimonials: Testimonial[] = [];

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
