import { DELIVERY, RESPONSE_TIME, UPTIME_SLA, contact, heroCoverageCities, solutions } from "@/data/home";
import { routes } from "@/lib/routes";

/* Extra copy for the V2 home page (our own wording). Client-supplied copy lives in client.ts. */

export const v2Hero = {
  kicker: ["Amitel", "Dedicated Internet", "Delhi NCR"],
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
  image: "/images/why/engineers.jpg",
  imageAlt: "Engineer working carefully on electronic equipment",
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

export const v2Contact = {
  label: "Get connected",
  points: ["Free feasibility check", `Reply within ${RESPONSE_TIME}`, "No data cap", "24/7 support"],
};

export const v2Links = { ill: routes.ill, contact: routes.contact };
