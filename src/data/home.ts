import { routes } from "@/lib/routes";
import { clientConnect, clientOffer } from "@/data/client";

export const companyName = "Amitel India Private Limited";
export const commonCopy = {
  getQuote: "Get a Quote",
  whatsapp: "WhatsApp Amitel",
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

// TODO: Confirm service availability in each listed city with operations before launch.
export const heroCoverageCities = ["Delhi", "Noida", "Greater Noida", "Gurugram", "Ghaziabad", "Faridabad"] as const;

export const solutionCopy = {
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

export const whyCopy = {
  supportImage: "/images/services/about-story-planning.jpg",
  supportAlt: "Amitel consultants planning an office network with a client team around a table",
  engineersImage: "/images/services/about-story-engineer-hands.jpg",
  engineersAlt: "Amitel engineer plugging a fibre cable into a router, with an optical power meter beside it",
  cta: "Talk to our team",
};

export const plansCopy = {
  planMessagePrefix: "I’m interested in the",
  planMessageSuffix: "plan.",
};

export const feasibilityCopy = {
  eyebrow: "Check your location",
  title: clientConnect.title,
  description: clientConnect.text,
  submit: "Request a callback",
  sending: "Sending request…",
  success: { title: "Thanks — your request has been received.", text: "Our team will be in touch.", close: "Close" },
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
  year: "2026",
  region: "Delhi NCR",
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
  invalidFields: "Please check the form fields and try again.",
  title: "New Amitel website enquiry",
};

export const footerServices = [
  { label: "Internet Leased Line", href: routes.ill },
  { label: "Managed Internet Leased Line", href: routes.managedIll },
  { label: "Managed Office Wi-Fi", href: routes.wifi },
  { label: "Office Network Solution", href: routes.network },
  { label: "Security Solution", href: routes.security },
];
