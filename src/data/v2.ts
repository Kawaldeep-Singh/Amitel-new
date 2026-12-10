import { DELIVERY, RESPONSE_TIME, UPTIME_SLA, contact, heroCoverageCities, solutions } from "@/data/home";
import { routes } from "@/lib/routes";

/* Copy for the V2 home page. Every claim reuses the confirmed constants from home.ts. */

export const v2Hero = {
  kicker: ["Amitel", "Dedicated Internet", "Delhi NCR"],
  titleA: "Dedicated internet,",
  titleAccent: "engineered",
  titleB: "for business.",
  text: "A fiber line that belongs only to your office. Same speed up and down, an uptime SLA in writing, and engineers who pick up around the clock.",
  primary: "Check feasibility",
  secondary: `Call ${contact.phoneDisplay}`,
  image: "/images/journey/office-real.jpg",
  imageAlt: "Bright modern office lounge with glass meeting rooms",
  specs: [
    { label: "Speeds", value: "Up to 10 Gbps" },
    { label: "Uptime SLA", value: UPTIME_SLA },
    { label: "Feasibility reply", value: RESPONSE_TIME },
    { label: "Installation", value: DELIVERY },
  ],
};

export const v2Ticker = [
  "1:1 dedicated bandwidth",
  "Symmetric upload & download",
  `${UPTIME_SLA} uptime SLA`,
  "24/7 support desk",
  `Installed in ${DELIVERY}`,
  "No data cap",
  "Free optional static IP",
  "Free bandwidth utilisation report",
  "Flexible contract period",
];

export const v2Manifesto = {
  label: "Why dedicated",
  text: "Most offices share their internet with every other building on the street. When everyone logs on at ten, everyone slows down. An Amitel leased line is yours alone: a dedicated fiber path from your office to the internet, the same speed in both directions, backed by an SLA and a team that answers at 3 a.m.",
};

export const v2Solutions = {
  label: "Solutions",
  title: "One partner for the whole connection",
  text: "From the fiber that enters your building to the Wi-Fi your team uses every day.",
  items: solutions.map((solution, index) => ({
    ...solution,
    points: [
      ["Dedicated 1:1 bandwidth", "Symmetric speeds up to 10 Gbps", "SLA-backed uptime"],
      ["Proactive monitoring", "Security and performance management", "Scales as you grow"],
      ["Coverage planned for your floor", "Business-grade access points", "Ongoing maintenance and updates"],
      ["Structured cabling", "Fiber installation", "Wired and wireless integration"],
      ["Firewalls and intrusion detection", "Encryption and antivirus", "Policies for every device"],
    ][index],
  })),
};

export const v2Compare = {
  label: "The difference",
  title: "Shared broadband slows down when you need it most",
  text: "Broadband speeds are shared between many customers, so they dip during working hours. A leased line keeps its full speed all day, in both directions.",
  caption: "Illustrative. Actual broadband performance varies by provider and location.",
  hours: ["8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm"],
  /* Percentage of subscribed speed through a working day (illustrative). */
  shared: [92, 58, 46, 52, 44, 61, 74],
  dedicated: [100, 100, 100, 100, 100, 100, 100],
  rows: [
    { feature: "Bandwidth", broadband: "Shared with neighbours", amitel: "Dedicated 1:1" },
    { feature: "Upload speed", broadband: "A fraction of download", amitel: "Same as download" },
    { feature: "Uptime", broadband: "Best effort", amitel: `${UPTIME_SLA} SLA` },
    { feature: "Support", broadband: "Shared call centre queue", amitel: "24/7 support desk" },
    { feature: "Static IP", broadband: "Usually extra cost", amitel: "1 WAN or 8 LAN IPs free" },
  ],
};

export const v2Process = {
  label: "How it works",
  title: `From enquiry to live in ${DELIVERY}`,
  steps: [
    { title: "Feasibility check", time: `Reply in ${RESPONSE_TIME}`, text: "Share your address. We confirm fiber availability for your building and suggest the right bandwidth." },
    { title: "Site survey", time: "At your convenience", text: "Our engineers check the entry point, rack space and the route the fiber will take inside your office." },
    { title: "Installation", time: `Within ${DELIVERY}`, text: "We lay the last mile, install and configure the equipment, and test the link end to end." },
    { title: "Live and monitored", time: "24/7", text: "Your line goes live with a relationship officer and a support desk that never closes." },
  ],
};

export const v2Why = {
  label: "Why Amitel",
  title: "Small enough to know you. Built to keep you online.",
  image: "/images/why/engineers.jpg",
  imageAlt: "Engineer working carefully on electronic equipment",
  reasons: [
    { title: "A named relationship officer", text: "One person who knows your account, plus a 24/7 support team behind them." },
    { title: `${UPTIME_SLA} uptime SLA`, text: "Availability commitments in writing, not best effort." },
    { title: `Delivered in ${DELIVERY}`, text: "Fast installation once feasibility is confirmed." },
    { title: "Symmetric, dedicated bandwidth", text: "Uploads as fast as downloads, never shared with anyone else." },
    { title: "Low latency, jitter and packet loss", text: "On-net routing that keeps calls, video and cloud apps smooth." },
    { title: "Free extras that matter", text: "Optional static IP and a bandwidth utilisation report at no extra cost." },
    { title: "Flexible contract period", text: "Terms that fit how your business plans." },
  ],
};

export const v2Industries = {
  label: "Industries",
  title: "Built around the way you work",
  items: [
    { key: "offices", name: "Corporate offices", need: "Video calls, cloud apps and VPNs for every desk", setup: ["Dedicated ILL", "Managed office Wi-Fi", "Firewall"], bandwidth: "100 Mbps – 1 Gbps", image: "/images/journey/office-real-alt.jpg", imageAlt: "Glass-walled office corridor" },
    { key: "healthcare", name: "Clinics & hospitals", need: "Fast uploads for scans, telemedicine and patient records", setup: ["Symmetric ILL", "Secure network segments", "24/7 support"], bandwidth: "50 – 200 Mbps", image: "/images/stock/workspace.jpg", imageAlt: "Quiet corridor with glass rooms" },
    { key: "education", name: "Schools & institutes", need: "Smart classrooms, online exams and campus-wide Wi-Fi", setup: ["Dedicated ILL", "Managed Wi-Fi", "Content filtering"], bandwidth: "100 – 200 Mbps", image: "/images/stock/office.jpg", imageAlt: "Long open hallway in a modern building" },
    { key: "manufacturing", name: "Factories & warehouses", need: "ERP, CCTV and inventory systems that cannot stop", setup: ["Leased line", "Structured cabling", "Network security"], bandwidth: "50 – 200 Mbps", image: "/images/hero/hero-2.jpg", imageAlt: "Technician working on an electronic circuit board" },
    { key: "retail", name: "Retail & showrooms", need: "Billing, payments and stock sync without a dropped transaction", setup: ["Dedicated ILL", "Guest Wi-Fi", "Firewall"], bandwidth: "10 – 50 Mbps", image: "/images/stock/building.jpg", imageAlt: "Commercial towers seen from street level" },
    { key: "startups", name: "Startups & co-working", need: "A connection that grows with every new hire", setup: ["Scalable ILL", "Managed Wi-Fi", "Static IP"], bandwidth: "10 – 100 Mbps", image: "/images/hero/hero-main.jpg", imageAlt: "A small team working on laptops around a table" },
  ],
};

export const v2Plans = {
  label: "Bandwidth",
  title: "Find the right speed for your team",
  slider: "How many people work in your office?",
  note: "Pricing and availability are confirmed for each location.",
  cta: "Ask about this plan",
};

export const v2Coverage = {
  label: "Coverage",
  title: "Across Delhi NCR",
  text: "Our network team serves offices across the region. Check availability for your exact building in minutes.",
  cities: heroCoverageCities,
  image: "/images/journey/internet-real.jpg",
  imageAlt: "City skyline at golden hour",
};

export const v2Faq = {
  label: "FAQ",
  title: "Questions businesses ask us",
  items: [
    { q: "What is an internet leased line?", a: "A leased line is a dedicated fiber connection reserved only for your business. Unlike broadband, the bandwidth is not shared with other customers, so your speed stays consistent all day." },
    { q: "How is it different from business broadband?", a: "Broadband is shared and usually asymmetric, with uploads much slower than downloads. A leased line gives you 1:1 dedicated bandwidth with the same upload and download speed, plus an uptime SLA." },
    { q: "What uptime do you guarantee?", a: `Our leased lines come with a ${UPTIME_SLA} uptime SLA, and the connection is monitored and supported 24/7.` },
    { q: "How long does installation take?", a: `We reply to feasibility requests within ${RESPONSE_TIME}. Once feasibility is confirmed, installation is typically completed within ${DELIVERY}.` },
    { q: "Which speeds are available?", a: "Plans start at 10 Mbps and go up to 10 Gbps. We recommend a speed based on your team size and how you use the internet." },
    { q: "Is there a data cap?", a: "No. Leased line plans have no data cap, so you can use your full bandwidth around the clock." },
    { q: "Do I get a static IP?", a: "Yes. You can choose one static WAN IP or eight static LAN IPs at no extra cost." },
    { q: "Which areas do you cover?", a: `We serve businesses across Delhi NCR, including ${heroCoverageCities.join(", ")}. Share your pincode and we will confirm availability for your building.` },
  ],
};

export const v2Contact = {
  label: "Get connected",
  title: "Let’s check your building",
  text: `Tell us where you are. We reply within ${RESPONSE_TIME}. 100% confidential.`,
  points: ["Free feasibility check", `Reply within ${RESPONSE_TIME}`, "No data cap", "24/7 support"],
};

export const v2Links = { ill: routes.ill, contact: routes.contact };
