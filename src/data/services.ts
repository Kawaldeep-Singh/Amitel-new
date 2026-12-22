
/*
 * Internet Leased Line page: copy from the client brief ("Internet Leased Line" PDF), word for word.
 * Plan cards: the brief asks for the reference site's card content (fusionnet.in/internetleasedline); it has no 10 Mbps card,
 * so that one uses the lines of the 10 Mbps card on the old amitel.in page. Neither site shows prices, so the cards have none.
 * Managed Internet Leased Line and Managed Office Wi-Fi pages: copy from the client briefs ("Managed Leased line" and
 * "Managed Office Wi-Fi" PDFs), word for word. The lists are titles only; the briefs give no descriptions for them.
 */

export const illPage = {
  label: "Internet Leased Line",
  title: "Want Dedicated Internet?",
  accent: "Dedicated Internet?",
  subtitle: "That's Our Speciality.",
  text: "We understand your business connectivity needs and deliver Internet Leased Line solutions built around your requirements.",
  image: "/images/services/ill-hero-fiber.jpg",
  alt: "Glowing strands of a fibre optic cable",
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

/* ---------- Managed Internet Leased Line ---------- */

export const managedPage = {
  label: "Managed Leased Line",
  /* Name of this service in the enquiry form's list. */
  product: "Managed Internet Leased Line",
  title: "Managed Internet Leased Line",
  accent: "Leased Line",
  subtitle: "Focus on your business with peace of mind.",
  text: "We manage, monitor and maintain your connectivity, so your team can focus on business while we take care of the network.",
  image: "/images/services/managed-office-team.jpg",
  alt: "People working together in a bright open office",
};

export const managedWhat = {
  title: "What Is a Managed Leased Line?",
  accent: "Managed Leased Line?",
  paragraphs: [
    "A Managed Leased Line is more than just a dedicated internet connection. It is a complete connectivity management service where experts take care of your leased line, from continuous network monitoring and performance management to fault detection and technical support.",
    "Whether your internet connection is sourced from Amitel or another ISP, our team helps manage its performance, resolve connectivity issues and keep your business network running smoothly. This allows your team to focus on daily operations without worrying about the technical challenges of managing the connection.",
  ],
  image: "/images/services/managed-service-desk.jpg",
  alt: "Support engineer with a headset working at two monitors",
};

export const managedBenefits = {
  title: "We Run the Network. You Run the Business.",
  accent: "You Run the Business.",
  subtitle: "Your Leased Line. Our Expertise.",
  text: "From network monitoring to technical support, we take care of every aspect of your leased line so your business stays connected, productive and worry-free.",
  label: "Key Benefits & Services",
  items: [
    "24×7 Network Monitoring & Management",
    "Proactive Fault Detection & Quick Resolution",
    "Network Performance Optimisation",
    "Bandwidth & Traffic Management",
    "SLA & Uptime Management",
    "ISP Coordination & Escalation Handling",
    "Regular Network Health Checks",
    "Network Performance Reports",
    "Dedicated Technical Support",
    "No Dedicated IT Staff Required",
  ],
};

export const managedWhy = {
  title: "Why Choose Amitel Managed Leased Line?",
  accent: "Amitel Managed Leased Line?",
  image: "/images/services/managed-support-team.jpg",
  alt: "Smiling support team wearing headsets",
  items: [
    "ISP Independent Management",
    "No Need to Change Your Existing ISP",
    "Single Point of Contact",
    "No Dedicated IT Staff Required",
    "Reduced Network Downtime",
    "Expert Network Management",
    "Flexible Management Plans",
    "Complete Network Visibility",
    "Proactive Issue Prevention",
    "Business-Focused Support",
  ],
};

/* ---------- Managed Office Wi-Fi ---------- */

export const wifiPage = {
  label: "Managed Office Wi-Fi",
  product: "Managed Office Wi-Fi",
  title: "Your Wi-Fi. Our Responsibility.",
  accent: "Our Responsibility.",
  subtitle: "Your Connectivity. Our Priority.",
  text: "We manage, monitor and maintain your business Wi-Fi, so your team stays connected and your business keeps moving.",
  image: "/images/stock/workspace.jpg",
  alt: "Modern office corridor with glass-walled meeting rooms",
};

export const wifiWhat = {
  title: "What Is Managed Wi-Fi?",
  accent: "Managed Wi-Fi?",
  lead: "More Than Wi-Fi. A Better Connected Workplace.",
  paragraphs: [
    "Managed Wi-Fi is a service where experts take care of your business wireless network, from planning and installation to configuration, monitoring and maintenance.",
    "Whether your internet connection comes from Amitel or another ISP, we manage your Wi-Fi infrastructure to provide seamless connectivity across your workplace. This means less technical hassle, better network control and more time for your team to focus on business.",
  ],
  image: "/images/solutions/managed-wifi-router.jpg",
  alt: "Wi-Fi router on a desk beside a laptop",
};

export const wifiBenefits = {
  title: "Benefits of Managed Wi-Fi",
  accent: "Managed Wi-Fi",
  items: [
    "Seamless Wi-Fi Coverage",
    "Centralised Wi-Fi Management",
    "No Dedicated IT Staff Required",
    "24×7 Network Monitoring",
    "Enhanced Network Security",
    "Quick Issue Resolution",
    "Scalable Wi-Fi Network",
    "Reduced IT Workload",
    "Better User Experience",
    "Reliable Wireless Connectivity",
  ],
};

export const wifiServices = {
  title: "Our Managed Wi-Fi Services",
  accent: "Wi-Fi Services",
  items: [
    "Wi-Fi Network Design & Planning",
    "Access Point Installation & Configuration",
    "Centralised Access Point Management",
    "Wi-Fi Performance Monitoring",
    "Network Security & Access Management",
    "Guest Wi-Fi Setup & Management",
    "Bandwidth & User Management",
    "Troubleshooting & Technical Support",
    "Device Health Checks & Maintenance",
    "Network Performance Reporting",
  ],
};

export const wifiWhy = {
  title: "Why Choose Amitel Managed Office Wi-Fi?",
  accent: "Amitel Managed Office Wi-Fi?",
  image: "/images/services/managed-guest-wifi.jpg",
  alt: "Person using a phone on Wi-Fi at a table",
  items: [
    "Seamless Office-Wide Coverage",
    "Works with Any ISP",
    "Centralised Wi-Fi Control",
    "Reduced IT Workload",
    "Reliable Network Performance",
    "Scalable Wi-Fi Solutions",
    "Expert Technical Support",
  ],
};
