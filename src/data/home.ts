import { routes } from "@/lib/routes";
import { clientConnect, clientOffer } from "@/data/client";

// Confirmed by the client brief: 99.95% guaranteed uptime.
export const UPTIME_SLA = "99.95%";
export const RESPONSE_TIME = "15 minutes";
export const DELIVERY = "3 days";
export const companyName = "Amitel India Private Limited";
export const siteCopy = {
  title: "Amitel | Internet Leased Line Provider in Delhi NCR",
  description: "Dedicated internet leased lines, managed network services and 24/7 support for businesses across Delhi NCR, with reliable connectivity from Amitel, Noida.",
};
export const commonCopy = {
  getQuote: "Get a Quote",
  whatsapp: "WhatsApp Amitel",
  comingSoon: "Coming soon",
  backHome: "Back to Home",
  callUs: "Call us",
  notFound: "Page not found",
};

export const contact = {
  /* En space after +91: a normal space (or two, which HTML collapses) all but disappears next to the narrow "1". */
  phoneDisplay: "+91\u200276782 09090",
  phoneHref: "tel:+917678209090",
  email: "Info@amitel.in",
  address: "C25, 1st Floor, C Block, Sector 8, Noida, Uttar Pradesh 201301",
  whatsapp: "https://wa.me/917678209090",
};

export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=100090391782477" },
  { name: "X", href: "https://twitter.com/Amitel_internet" },
  { name: "Instagram", href: "https://www.instagram.com/amitel_business/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/amitel-business-1b8843266/" },
];

export const navigation = [
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.about },
  {
    label: "Internet Leased Line",
    items: [
      { label: "Internet Leased Line", href: routes.ill, image: "/images/solutions/leased-line-fiber.jpg", description: "Dedicated bandwidth for critical business operations." },
      { label: "Managed Internet Leased Line", href: routes.managedIll, image: "/images/solutions/managed-ill-technician.jpg", description: "Monitoring, security and ongoing network management." },
    ],
  },
  {
    label: "Network Solution",
    items: [
      { label: "Managed Office Wi-Fi", href: routes.wifi, image: "/images/solutions/managed-wifi-router.jpg", description: "Plan, secure and maintain office wireless networks." },
      { label: "Office Network Solution", href: routes.network, image: "/images/solutions/office-network-cabling.jpg", description: "Structured cabling and office network infrastructure." },
      { label: "Security Solutions", href: routes.security, image: "/images/solutions/security-lock.jpg", description: "Network security tools for business environments." },
    ],
  },
  { label: "Blog", href: routes.blog },
  { label: "Contact", href: routes.contact },
];

export const heroRotatingWords = ["offices", "clinics", "schools", "factories", "startups", "stores"] as const;

// TODO: Confirm service availability in each listed city with operations before launch.
export const heroCoverageCities = ["Delhi", "Noida", "Greater Noida", "Gurugram", "Ghaziabad", "Faridabad"] as const;

export const trustCopy = {
  title: "Built for business-critical connections",
  label: "Trusted by businesses across Delhi NCR",
  logoAriaLabel: "Placeholder client logos",
  stats: [
    { value: "[X]+", label: "Business clients", animate: false },
    { value: UPTIME_SLA, label: "Uptime SLA", animate: true },
    { value: "24/7", label: "Support", animate: false },
    { value: "[X]+", label: "Years of experience", animate: false },
  ],
  logos: ["[CLIENT LOGO]", "[CLIENT LOGO]", "[CLIENT LOGO]", "[CLIENT LOGO]", "[CLIENT LOGO]", "[CLIENT LOGO]"],
};

export const solutionCopy = {
  sectionEyebrow: "Our Solutions",
  sectionTitle: clientOffer.title,
  sectionDescription: clientOffer.text,
  eyebrow: "Amitel connectivity",
  explore: "Explore",
};

export const solutions = [
  {
    number: "01", title: "Internet Leased Line", href: routes.ill, image: "/images/solutions/leased-line-fiber.jpg", alt: "Glowing strands of a fiber optic cable",
    description: "A dedicated, high-speed internet connection designed for businesses, ensuring reliable and consistent performance for critical online activities.",
  },
  {
    number: "02", title: "Managed Internet Leased Line", href: routes.managedIll, image: "/images/solutions/managed-ill-technician.jpg", alt: "Technician checking a network rack with a handheld tester",
    description: "Choose a trusted ISP, monitor performance, maintain security, and plan for scalability as your business grows.",
  },
  {
    number: "03", title: "Managed Office Wi-Fi", href: routes.wifi, image: "/images/solutions/managed-wifi-router.jpg", alt: "Wi-Fi router on a desk beside a laptop",
    description: "Plan network layout, use quality hardware, focus on security, and perform regular maintenance and updates.",
  },
  {
    number: "04", title: "Office Network Solution", href: routes.network, image: "/images/solutions/office-network-cabling.jpg", alt: "Blue network cables plugged into office network switches",
    description: "Structured cabling, fiber installation and wireless integration for office network infrastructure.",
  },
  {
    number: "05", title: "Security Solution", href: routes.security, image: "/images/solutions/security-lock.jpg", alt: "Closed padlock resting on a laptop keyboard",
    description: "Technologies like firewalls, antivirus, encryption, and intrusion detection to protect against cyber threats.",
  },
];

export const journeyCopy = {
  eyebrow: "How It Works",
  title: "From your office to the internet, on a path that is yours alone",
  cta: "Start Your Enquiry",
  feasibilityTiming: "Feasibility check in",
  installationTiming: "installation in",
  stations: [
    { title: "Your Office", image: "/images/journey/office-real-alt.jpg", alt: "Bright glass-walled modern office corridor", description: "Your team connects through the local network built around your workspace.\nA considered setup begins with how your business works." },
    { title: "Dedicated Last-Mile Fiber", image: "/images/journey/fiber-real.jpg", alt: "Yellow fiber optic cables connected to a telecom network switch", description: "A dedicated connection carries traffic between your premises and the network.\nAvailability is confirmed for your location before the service is planned." },
    { title: "Amitel Core Network", image: "/images/journey/core-real.jpg", alt: "Network and server equipment in a data center rack", description: "Your traffic moves through network infrastructure designed for business use.\nThe connection is monitored and supported around the clock." },
    { title: "The Global Internet", image: "/images/journey/internet-real.jpg", alt: "Kuala Lumpur city skyline at golden hour", description: "From your office, the connection reaches the services your business relies on.\nA dedicated path supports consistent upload and download speeds." },
  ],
};

export const anatomyCopy = {
  eyebrow: "Anatomy of a Leased Line",
  title: "What sits between your office and the internet",
  steps: [
    { title: "Your Office", description: "Your team connects to a dedicated line, not a shared one.", image: "/images/journey/office.jpg" },
    { title: "Dedicated last-mile fiber", description: "A fiber link meant only for your traffic.", image: "/images/journey/last-mile.jpg" },
    { title: "Amitel core network", description: "SLA-backed core with 24/7 monitoring.", image: "/images/journey/core.jpg" },
    { title: "The internet", description: "Symmetric bandwidth out to the world.", image: "/images/stock/building.jpg" },
  ],
};

export const compareCopy = {
  eyebrow: "A clearer connection",
  title: "Shared broadband vs Amitel Dedicated",
  caption: "Illustrative comparison",
  download: "Download",
  upload: "Upload",
  dedicated: "Dedicated",
  shared: "Shared",
  feature: "Feature",
  broadbandLabel: "Broadband",
  amitelLabel: "Amitel ILL",
  lanes: [
    { name: "Shared broadband", note: "Shared capacity · variable upload", download: 88, upload: 29, tone: "muted" },
    { name: "Amitel dedicated", note: "Dedicated capacity · symmetric speeds", download: 88, upload: 88, tone: "red" },
  ],
  table: [
    { feature: "Bandwidth", broadband: "Shared", amitel: "Dedicated 1:1" },
    { feature: "Speed", broadband: "Asymmetric", amitel: "Symmetric" },
    { feature: "Uptime", broadband: "No guarantee", amitel: "SLA-backed" },
    { feature: "Support", broadband: "Standard", amitel: "24/7 priority" },
    { feature: "Static IP", broadband: "Extra cost", amitel: "Free optional 1 Static WAN IP or 8 Static LAN IP" },
  ],
  cta: "Get a Free Consultation",
};

export const whyCopy = {
  supportImage: "/images/services/about-story-planning.jpg",
  supportAlt: "Amitel consultants planning an office network with a client team around a table",
  engineersImage: "/images/services/about-story-engineer-hands.jpg",
  engineersAlt: "Amitel engineer plugging a fibre cable into a router, with an optical power meter beside it",
  cta: "Talk to our team",
};

export const plansCopy = {
  eyebrow: "Choose your bandwidth",
  rangeMin: 5,
  rangeMax: 250,
  title: "Find the right bandwidth for your team",
  sliderLabel: "How many people are on your team?",
  recommendation: "Recommended for your team:",
  planMessagePrefix: "I’m interested in the",
  planMessageSuffix: "plan.",
  ticks: ["10", "50", "100", "200", "250+"],
  tiers: [
    { bandwidth: "10 Mbps", employees: "Ideal for 5 to 10 employees", min: 5, max: 10 },
    { bandwidth: "50 Mbps", employees: "Ideal for 25 to 50 employees", min: 25, max: 50 },
    { bandwidth: "100 Mbps", employees: "Ideal for 50 to 100 employees", min: 50, max: 100 },
    { bandwidth: "200 Mbps", employees: "Ideal for 100 to 200 employees", min: 100, max: 200 },
    { bandwidth: "1 Gbps", employees: "Ideal for 200+ employees", min: 200, max: 250 },
  ],
  featureLabel: "Best for",
  features: ["Light web browsing", "Occasional uploads & downloads", "VoIP"],
  cta: "Ask about this plan",
  noPricing: "Pricing and availability are confirmed for each location.",
};

export function getRecommendedPlanForEmployees(employees: number) {
  const safeEmployees = Math.min(plansCopy.rangeMax, Math.max(plansCopy.rangeMin, employees));
  return plansCopy.tiers.find((tier) => safeEmployees <= tier.max) ?? plansCopy.tiers.at(-1)!;
}

export const feasibilityCopy = {
  eyebrow: "Check your location",
  title: clientConnect.title,
  description: clientConnect.text,
  submit: "Request a callback",
  sending: "Sending request…",
  success: "Thanks — your request has been received. Our team will be in touch.",
  error: "We couldn’t send your request. Please try again or call us directly.",
  companyName,
  phonePlaceholder: "10-digit mobile number",
  steps: { next: "Next", back: "Back", of: "of", label: "Step", titles: ["Your details", "What you need"] },
  labels: { name: "Your name", phone: "Phone number", email: "Work email", company: "Company name", city: "City", pincode: "Pincode", product: "What do you need?", message: "Anything else?" },
  products: ["Internet Leased Line", "Managed Internet Leased Line", "Managed Office Wi-Fi", "Office Network Solution", "Security Solution"],
};

export const footerCopy = {
  description: "Dedicated internet and business networking for teams across Delhi NCR.",
  services: "Services",
  company: "Company",
  contact: "Contact",
  availability: "24/7 Service Available",
  copyright: "Amitel. All rights reserved.",
  year: "2026",
  region: "Delhi NCR",
  tagline: "Dedicated internet and business networking for teams across Delhi NCR.",
  coverage: "Coverage",
  backToTop: "Back to top",
  ctaTitle: "Questions about your connection? Talk to our team.",
  ctaText: "Feasibility, pricing or support for an existing link. We are available 24/7.",
  cards: {
    call: "Call 24/7",
    whatsapp: "WhatsApp",
    whatsappValue: "Chat with our team",
    email: "Email",
    visit: "Visit our office",
    visitValue: "Sector 8, Noida",
  },
};

export const leadApiCopy = {
  tooMany: "Too many requests. Please try again later.",
  invalidRequest: "Invalid request body.",
  invalidFields: "Please check the form fields and try again.",
  emailFailure: "The email service could not accept the enquiry.",
  subject: "New Amitel website enquiry",
  fallbackSender: "Amitel Website <onboarding@resend.dev>",
  title: "New Amitel website enquiry",
};

export const footerServices = [
  { label: "Internet Leased Line", href: routes.ill },
  { label: "Managed Internet Leased Line", href: routes.managedIll },
  { label: "Managed Office Wi-Fi", href: routes.wifi },
  { label: "Office Network Solution", href: routes.network },
  { label: "Security Solution", href: routes.security },
];
