import { blogHref, blogPosts } from "@/data/blog";
import { companyName, navigation } from "@/data/home";
import { routes } from "@/lib/routes";

/* Terms & Conditions and Sitemap copy.
   amitel.in has no Terms page, so the terms below are a DRAFT written for this site.
   They must be reviewed and approved by Amitel (legal) before the site goes live. */

export const termsPage: LegalPage = {
  label: "Terms & Conditions",
  title: "Terms & Conditions",
  accent: "Conditions",
  text: `Please read these terms carefully. They apply to this website and to the services provided by ${companyName}.`,
  updatedLabel: "Last updated",
  updated: "December 2026",
  tocTitle: "On this page",
  image: "/images/stock/fiber.jpg",
};

export type LegalSection = { id: string; title: string; paragraphs?: string[]; points?: string[] };
export type LegalPage = { label: string; title: string; accent: string; text: string; updatedLabel: string; updated: string; tocTitle: string; image: string };
export type LegalContact = { title: string; text: string; call: string; email: string };

export const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      `These Terms & Conditions govern your use of this website and of the internet and networking services offered by ${companyName} ("Amitel", "we", "us" or "our").`,
      "By using this website, sending us an enquiry or using our services, you agree to these terms. If you do not agree with them, please do not use the website or the services.",
    ],
  },
  {
    id: "services",
    title: "Our Services",
    paragraphs: [
      "Amitel provides Internet Leased Line, Managed Internet Leased Line, Managed Office Wi-Fi, Office Network and Security solutions for businesses.",
      "The exact scope, bandwidth, charges and service commitments for your connection are set out in the proposal, order form or agreement signed with you. If that document differs from these terms, that document applies.",
    ],
  },
  {
    id: "feasibility",
    title: "Feasibility and Installation",
    points: [
      "Every new connection is subject to a feasibility check at your location.",
      "Delivery timelines shared with you are estimates and depend on site readiness, permissions and other factors outside our control.",
      "You agree to give our team safe and timely access to your premises, along with the power and space needed to install and maintain the connection.",
    ],
  },
  {
    id: "use",
    title: "Acceptable Use",
    paragraphs: ["You are responsible for how the service is used at your premises. You agree not to use, or allow others to use, the service to:"],
    points: [
      "Break any law or regulation that applies in India.",
      "Send spam, malware or any other harmful or unlawful content.",
      "Gain unauthorised access to, or interfere with, any network, system or data.",
      "Resell or share the service with a third party without our written consent.",
    ],
  },
  {
    id: "payment",
    title: "Charges and Payment",
    points: [
      "Charges, billing cycle and payment terms are as stated in your proposal, order form or invoice.",
      "Applicable taxes are charged in addition to the service charges.",
      "Invoices must be paid by their due date. We may suspend the service if a payment remains overdue after notice.",
    ],
  },
  {
    id: "equipment",
    title: "Equipment",
    paragraphs: [
      "Any equipment we install at your premises to deliver the service remains the property of Amitel unless it has been sold to you in writing.",
      "You agree to take reasonable care of this equipment and to return it in good working condition when the service ends.",
    ],
  },
  {
    id: "support",
    title: "Service Availability and Support",
    paragraphs: [
      "We work to keep your connection running and our support team is available 24×7. Service levels, where applicable, are those stated in your agreement.",
      "Planned maintenance, faults in third-party networks, power failures, fibre cuts and events beyond our reasonable control may affect the service from time to time.",
    ],
  },
  {
    id: "website",
    title: "Website Content",
    paragraphs: [
      "The information on this website is provided for general information and may change without notice. Plans and features shown are subject to feasibility and confirmation by our team.",
      `All text, graphics, logos and other content on this website belong to ${companyName} or its licensors and may not be copied or reused without our written permission.`,
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    paragraphs: ["The details you share with us through this website, such as your name, phone number and email, are used to respond to your enquiry and to provide our services, as described in our Privacy Policy."],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by law, Amitel is not liable for any indirect or consequential loss, including loss of data, revenue or profit, arising from the use of this website or the services.",
      "Any remedy for a service interruption is limited to what is set out in your agreement with us.",
    ],
  },
  {
    id: "termination",
    title: "Suspension and Termination",
    paragraphs: [
      "We may suspend or terminate the service if these terms or your agreement are breached, if payments remain overdue, or if we are required to do so by law or by a government authority.",
      "Notice periods and any charges that apply on termination are as stated in your agreement.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: ["We may update these terms from time to time. The updated version will be posted on this page, and continued use of the website or the services means you accept it."],
  },
  {
    id: "law",
    title: "Governing Law",
    paragraphs: ["These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of the courts at Gautam Buddh Nagar (Noida), Uttar Pradesh."],
  },
];

export const termsContact: LegalContact = {
  title: "Questions About These Terms?",
  text: "Our team is available 24×7 to help.",
  call: "Call us",
  email: "Email us",
};

/* ---------- Privacy Policy (DRAFT, same review needed as the terms) ---------- */

export const privacyPage: LegalPage = {
  label: "Privacy Policy",
  title: "Privacy Policy",
  accent: "Policy",
  text: `How ${companyName} collects, uses and protects the information you share with us.`,
  updatedLabel: "Last updated",
  updated: "December 2026",
  tocTitle: "On this page",
  image: "/images/stock/data-center.jpg",
};

export const privacySections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      `${companyName} ("Amitel", "we", "us" or "our") respects your privacy. This policy explains what information we collect through this website and our services, and how we use it.`,
      "By using this website or sharing your details with us, you agree to this policy.",
    ],
  },
  {
    id: "collect",
    title: "Information We Collect",
    paragraphs: ["When you fill in a form on this website, or contact us by phone, WhatsApp or email, we may collect:"],
    points: [
      "Your name, phone number and email address.",
      "Your company name, city and pincode.",
      "The service you are interested in and any message you send us.",
      "Details needed to install, bill and support your connection, if you become a customer.",
    ],
  },
  {
    id: "use",
    title: "How We Use Your Information",
    points: [
      "To respond to your enquiry and check feasibility at your location.",
      "To share proposals and provide, bill and support our services.",
      "To send you service-related updates.",
      "To meet our legal and regulatory obligations.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing of Information",
    paragraphs: [
      "We do not sell your personal information.",
      "We may share it with partners and service providers who help us deliver our services, and with government or regulatory authorities when the law requires it.",
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    paragraphs: ["This website links to or uses third-party services such as Google Maps, WhatsApp and our social media pages. These services have their own privacy policies, and we are not responsible for how they handle your information."],
  },
  {
    id: "security",
    title: "Data Security",
    paragraphs: ["We take reasonable steps to protect your information from unauthorised access, loss or misuse. However, no method of sending or storing data over the internet is completely secure."],
  },
  {
    id: "retention",
    title: "Data Retention",
    paragraphs: ["We keep your information only for as long as it is needed for the purposes described in this policy, or as required by law."],
  },
  {
    id: "rights",
    title: "Your Choices",
    paragraphs: ["You can ask us to see, correct or delete the personal information we hold about you, or to stop contacting you, by writing to us at the email address below."],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    paragraphs: ["We may update this policy from time to time. The updated version will be posted on this page."],
  },
];

export const privacyContact: LegalContact = {
  title: "Questions About Your Privacy?",
  text: "Our team is available 24\u00d77 to help.",
  call: "Call us",
  email: "Email us",
};

/* ---------- Sitemap ---------- */

export const sitemapPage = {
  label: "Sitemap",
  title: "Sitemap",
  accent: "Sitemap",
  text: "Every page of the Amitel website, in one place.",
  image: "/images/stock/data-center.jpg",
  pagesLabel: { one: "page", many: "pages" },
};

export type SitemapLink = { label: string; href: string; image?: string; description?: string };
const solutionGroups = navigation.flatMap((item) => item.items ? [{ title: item.label, links: item.items as SitemapLink[] }] : []);

export const sitemapGroups: { title: string; links: SitemapLink[] }[] = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: routes.home },
      { label: "About Us", href: routes.about },
      { label: "Blog", href: routes.blog },
      { label: "Contact Us", href: routes.contact },
    ],
  },
  ...solutionGroups,
  { title: "Blog", links: blogPosts.map(({ slug, title, image }) => ({ label: title, href: blogHref(slug), image })) },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: routes.terms },
      { label: "Privacy Policy", href: routes.privacy },
      { label: "Sitemap", href: routes.sitemap },
    ],
  },
];

