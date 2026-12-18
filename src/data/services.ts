
/*
 * Internet Leased Line page: copy from the client brief ("Internet Leased Line" PDF), word for word.
 * Plan cards: the brief asks for the reference site's card content (fusionnet.in/internetleasedline); it has no 10 Mbps card,
 * so that one uses the lines of the 10 Mbps card on the old amitel.in page. Neither site shows prices, so the cards have none.
 * Managed Internet Leased Line page: copy from the matching page on amitel.in, tidied up (grammar, spacing).
 */

export const illPage = {
  label: "Internet Leased Line",
  title: "Want Dedicated Internet?",
  accent: "Dedicated Internet?",
  subtitle: "That's Our Speciality.",
  text: "We understand your business connectivity needs and deliver Internet Leased Line solutions built around your requirements.",
  image: "/images/journey/office-real.jpg",
  alt: "Modern office with a reception desk, lounge and workstations",
};

export const illWhat = {
  title: "What Is an Internet Leased Line?",
  accent: "Internet Leased Line?",
  lead: "An Internet Leased Line is a dedicated internet connection exclusively for your business.",
  paragraphs: [
    "Unlike a regular broadband connection, where internet bandwidth is shared among multiple users, an Internet Leased Line provides dedicated bandwidth for your business. This means you get consistent internet speeds, equal upload and download speeds, and reliable connectivity throughout the day.",
    "Whether your team is attending video meetings, accessing cloud applications, transferring large files or managing daily operations, a dedicated internet connection helps your business stay connected and productive.",
  ],
  image: "/images/services/ill-video-meeting.jpg",
  alt: "Team in a meeting room on a video call",
};

export const illReasons = {
  title: "Why Businesses Choose Internet Leased Line?",
  accent: "Internet Leased Line?",
  items: ["Dedicated Bandwidth", "Symmetric Speed", "99.95% Uptime SLA", "Static Public IP", "Scalable Bandwidth", "24×7 Support"],
};

export const illPlans = {
  title: "Choose the Right Internet Plan for Your Business",
  accent: "for Your Business",
  text: "Explore our dedicated Internet Leased Line plans with speeds and pricing designed to match your business requirements.",
  cta: "Enquire Now",
  items: [
    { speed: "10", ideal: "Ideal for 5 to 10 Employees", points: ["Light web browsing", "Occasional uploads & downloads", "VoIP"] },
    { speed: "20", ideal: "Ideal for Small Offices", points: ["Emails & web browsing", "Video meetings", "Cloud applications", "Online business tools", "Small teams"] },
    { speed: "50", ideal: "Ideal for Growing Offices", points: ["Multiple video meetings", "Cloud applications", "CRM & ERP", "File sharing", "Small to mid-sized teams"] },
    { speed: "100", ideal: "Ideal for Growing Businesses", points: ["Multiple teams & users", "Cloud-based applications", "Video conferencing", "Large file sharing", "Business operations"] },
    { speed: "200", ideal: "Ideal for Medium Businesses", points: ["Heavy cloud usage", "Multiple departments", "Large file transfers", "Video conferencing", "Data-intensive applications"] },
    { speed: "500", ideal: "Ideal for High-Usage Businesses", points: ["Enterprise cloud applications", "High-volume data transfer", "Multiple departments", "Multi-location connectivity", "Large-scale operations"] },
    { speed: "1000", ideal: "Ideal for Large Enterprises", points: ["Mission-critical applications", "High-volume data workloads", "Multiple locations", "Enterprise cloud platforms", "Large-scale business operations"] },
  ],
  unit: "Mbps",
  more: { title: "Want 1000+ Bandwidth?", text: "Get a Custom Internet Leased Line Solution", cta: "Let's Connect" },
};

export const illWhy = {
  title: "Why Choose Amitel Internet Leased Line?",
  accent: "Amitel Internet Leased Line?",
  image: "/images/services/ill-fiber-switch.jpg",
  alt: "Fiber cables plugged into a network switch",
  items: [
    "Flexible Contract Terms",
    "Fast Delivery in 3 Days",
    "99.95% Guaranteed Uptime",
    "Backup-enabled Leased Line",
    "Up to 10 Gbps Speeds",
    "Symmetric Upload & Download",
    "FREE Static WAN IP",
    "Up to 8 Static LAN IPs",
    "24×7 Network Monitoring",
    "Bandwidth Usage Reports",
    "Realtime Network Visibility",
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
