import { contact, DELIVERY, UPTIME_SLA } from "@/data/home";
import { routes } from "@/lib/routes";

/*
 * Copy for the Internet Leased Line and Managed Internet Leased Line pages, taken from the matching pages on amitel.in
 * and tidied up (grammar, spacing). No claims beyond those pages and the client brief.
 * The old pages say both 99.5% and 99.95% uptime; the client brief confirms 99.95%, so that is used throughout.
 */

export const illPage = {
  title: "Internet Leased Line",
  accent: "Leased Line",
  subtitle: "Don’t like to share? Go dedicated and maximise your internet speed.",
  text: "A dedicated, high-speed internet connection designed for businesses, ensuring reliable and consistent performance for critical online activities.",
  image: "/images/journey/office-real.jpg",
  alt: "Modern office with a reception desk, lounge and workstations",
  office: "Your office",
  stages: [
    { title: "10 Gbps", text: "Maximum speed" },
    { title: UPTIME_SLA, text: "Service uptime SLA" },
    { title: DELIVERY, text: "Fast delivery" },
    { title: "24×7", text: "Support team" },
  ],
};

export const illAdvantages = {
  title: "Why a Leased Line Beats a Shared Connection",
  accent: "a Shared Connection",
  text: "Leased line services offer a number of advantages over traditional internet connections.",
  shared: { title: "Traditional connection", text: "Everyone nearby uses the same line" },
  dedicated: { title: "Amitel leased line", text: "One line, used only by your office" },
  labels: { you: "Your office", others: "Other users", download: "Download", upload: "Upload" },
  items: [
    { title: "Dedicated bandwidth", text: "Your bandwidth is guaranteed to be available at all times, so there is no slowdown or lag, even during peak traffic hours." },
    { title: "Symmetrical speeds", text: "Upload and download run at the same speed, so you can send files as quickly as you receive them." },
    { title: "Reliability", text: "A highly reliable, consistent connection. Essential for businesses that depend on the internet for critical operations." },
  ],
};

export const illBenefits = {
  title: "Built for Speed. Made to Stay Up.",
  accent: "Made to Stay Up.",
  items: [
    { title: "Runway Speeds", text: "Up to 10 Gbps of uninterrupted internet speed and dedicated connectivity at your fingertips.", image: "/images/services/ill-light-trails.jpg", alt: "Light trails of fast traffic on a road at night" },
    { title: "Uncompromised Bandwidth", text: "Get the full symmetric bandwidth you subscribed for, with balanced upload and download at all times.", image: "/images/services/ill-video-meeting.jpg", alt: "Team in a meeting room on a video call" },
    { title: "High Network Performance", text: "Guaranteed committed information rate on-net, with ultra-low latency, jitter and packet loss.", image: "/images/services/ill-monitoring-screen.jpg", alt: "Screen showing live performance graphs" },
    { title: "Enterprise Grade Reliability", text: "A dedicated fiber link to the internet that prioritises your traffic to meet your specific demands.", image: "/images/services/ill-fiber-switch.jpg", alt: "Fiber cables plugged into a network switch" },
  ],
};

export const illPlans = {
  title: "Choose the Dedicated Internet Plan for Your Business",
  accent: "for Your Business",
  prompt: "Pick a speed",
  cta: "Book Now",
  includedTitle: "With your line",
  included: [
    "Flexible contract period",
    `Fast delivery of service within ${DELIVERY}`,
    `${UPTIME_SLA} service uptime SLA`,
    "On-net ultra-low latency, jitter and packet loss",
    "Dedicated bandwidth and symmetric speeds",
    "Guaranteed committed information rate on-net",
    "Dedicated relationship officer and 24/7 support team",
    "FREE optional 1 Static WAN IP or 8 Static LAN IPs",
    "FREE optional bandwidth utilisation report",
    "Optional enterprise-grade router",
  ],
};

export const illAddOns = {
  title: "Services That Go With Your Line",
  accent: "With Your Line",
  items: [
    { title: "Secured Internet", text: "With our Managed Firewall Services", href: routes.security },
    { title: "Anti-Spam", text: "With our Managed WiFi Services", href: routes.wifi },
    { title: "Network Management", text: "With our Managed CPE Services", href: routes.network },
    { title: "Crystal Clear Voice", text: "With our high-end voice service", href: contact.phoneHref },
  ],
};

export const managedPage = {
  title: "Managed Internet Leased Line",
  accent: "Leased Line",
  subtitle: "Focus on your business with peace of mind.",
  text: "From initial setup to ongoing maintenance and support, Amitel manages your network requirements, allowing you to concentrate on other vital aspects of your business.",
  image: "/images/services/managed-office-team.jpg",
  alt: "People working together in a bright open office",
  office: "Your office",
  stages: [
    { title: "Initial setup", text: "Project management with a single point of contact." },
    { title: "Ongoing maintenance", text: "Real-time monitoring that detects issues early." },
    { title: "24/7 support", text: "A service desk for outages and quick resolution." },
  ],
};

export const managedBenefits = {
  title: "We Run the Network. You Run the Business.",
  accent: "You Run the Business.",
  items: [
    { title: "Optimal Connectivity", text: "Unlock a new era of productivity with our high-performance fiber network. Lightning-fast speeds and low latency let you upload, download and collaborate with unprecedented efficiency.", image: "/images/services/ill-video-meeting.jpg", alt: "Team in a meeting room on a video call" },
    { title: "Central Management", text: "No more coordinating between multiple vendors. Our enterprise-grade service desk is available 24/7 for end-to-end monitoring, outage notification, circuit trouble isolation and quick resolution.", image: "/images/services/managed-service-desk.jpg", alt: "Support engineer with a headset working at two monitors" },
    { title: "Cost-Effectiveness", text: "We take care of everything at an affordable fixed monthly cost. There is no upfront CAPEX for new network equipment and no constant training for your IT team.", image: "/images/services/managed-budget.jpg", alt: "Person working through figures with a calculator" },
    { title: "Expert Support", text: "Immediate access to a dedicated team with the specialised skills to keep your network up and running, and to the latest technology, so you can compete with enterprise-level organisations.", image: "/images/services/managed-support-team.jpg", alt: "Smiling support team wearing headsets" },
  ],
};

export const managedFeatures = {
  title: "Key Features of Amitel Managed Network",
  accent: "Managed Network",
  monitoring: { title: "Real-time Monitoring", text: "Continuous, real-time monitoring to detect issues proactively and maintain uninterrupted connectivity." },
  support: { title: "End-to-End Support", text: "A single point of contact for everything, from project management to rapid troubleshooting and issue resolution.", steps: ["Project management", "Troubleshooting", "Issue resolution"] },
  cloud: { title: "Cloud Monitoring", text: "A centralised cloud dashboard for easy remote oversight and configuration of your entire network infrastructure." },
  equipment: { title: "Quality Equipment", text: "Unmatched connectivity and performance, driven by our fiber broadband network and industry-grade 802 technology." },
};

export const managedGuest = {
  title: "Are Customers Using Your Network as Well?",
  accent: "Your Network",
  text: "Here’s how Amitel Managed WiFi Services enhance the experience for both you and your customers.",
  image: "/images/services/managed-guest-wifi.jpg",
  alt: "Customer using a phone at a café table",
  items: [
    { title: "Customisable Landing Page", text: "Choose what your customers see when they log in to your WiFi: brief surveys, micro questionnaires or your own digital ads, designed to match your branding." },
    { title: "Analytics Dashboard", text: "Data gathered from logins is presented on a cloud-managed dashboard, giving you easy access to valuable customer insights." },
    { title: "Customer Segmentation", text: "Group your customers by demographics, personality traits, usage behaviour or location, then tailor their experience and launch precise marketing campaigns." },
  ],
  /* Labels inside the drawn phone screen (decorative). */
  mock: { brand: "Your brand", welcome: "Welcome! You’re almost online.", question: "How was your visit today?", answers: ["Great", "Good", "Could be better"], connect: "Connect to WiFi", visits: "Visits this week", groups: ["Demographics", "Personality traits", "Usage behaviour", "Location"], campaign: "Create campaign" },
};
