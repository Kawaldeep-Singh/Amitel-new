
/*
 * Internet Leased Line page: copy from the client brief ("Internet Leased Line" PDF), word for word.
 * Plan cards: the brief asks for the reference site's card content (fusionnet.in/internetleasedline); it has no 10 Mbps card,
 * so that one uses the lines of the 10 Mbps card on the old amitel.in page. Neither site shows prices, so the cards have none.
 * Managed Internet Leased Line and Managed Office Wi-Fi pages: copy from the client briefs ("Managed Leased line" and
 * "Managed Office Wi-Fi" PDFs), word for word. The lists are titles only; the briefs give no descriptions for them.
 */

export const illPage = {
  label: "Internet Leased Line",
  title: "Want Internet Leased Line?",
  accent: "Internet Leased Line?",
  subtitle: "That's Our Speciality.",
  text: "We understand your business connectivity needs and deliver Internet Leased Line solutions built around your requirements.",
  image: "/images/services/ill-hero-dedicated-line.jpg",
  alt: "Glowing red fibre line plugged into a network switch, with a team on a video call in the office behind",
};

export const illWhat = {
  title: "What Is an Internet Leased Line?",
  accent: "Internet Leased Line?",
  lead: "An Internet Leased Line is a dedicated internet connection exclusively for your business.",
  paragraphs: [
    "Unlike a regular broadband connection, where internet bandwidth is shared among multiple users, an Internet Leased Line provides dedicated bandwidth for your business. This means you get consistent internet speeds, equal upload and download speeds, and reliable connectivity throughout the day.",
    "Whether your team is attending video meetings, accessing cloud applications, transferring large files or managing daily operations, a dedicated internet connection helps your business stay connected and productive.",
  ],
  image: "/images/services/ill-what-meeting-room.jpg",
  alt: "Team in an office meeting room on a clear video call, sharing a chart and uploading files to the cloud",
};

export const illReasons = {
  title: "Why Businesses Choose Internet Leased Line?",
  accent: "Internet Leased Line?",
  items: ["Dedicated Bandwidth", "Symmetric Speed", "Guaranteed SLA  ", "Static Public IP", "Scalable Bandwidth", "24×7 Support"],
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
  image: "/images/services/managed-hero-peace-of-mind.jpg",
  alt: "Business owner working calmly at a laptop while an Amitel engineer monitors the network in the glass room behind",
};

export const managedWhat = {
  title: "What Is a Managed Leased Line?",
  accent: "Managed Leased Line?",
  paragraphs: [
    "A Managed Leased Line is more than just a dedicated internet connection. It is a complete connectivity management service where experts take care of your leased line, from continuous network monitoring and performance management to fault detection and technical support.",
    "Whether your internet connection is sourced from Amitel or another ISP, our team helps manage its performance, resolve connectivity issues and keep your business network running smoothly. This allows your team to focus on daily operations without worrying about the technical challenges of managing the connection.",
  ],
  image: "/images/services/managed-what-noc-engineer.jpg",
  alt: "Amitel support engineer with a headset watching a network monitoring dashboard",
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
  image: "/images/services/managed-why-client-visit.jpg",
  alt: "Amitel engineer showing a business owner her network health report on a tablet",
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
  image: "/images/services/wifi-hero-office-team.jpg",
  alt: "Indian office team at work under a ceiling Wi-Fi access point, with a network switch cabinet on the right",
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
  image: "/images/services/wifi-why-indian-office.jpg",
  alt: "Smiling businesswoman using her phone on office Wi-Fi, with a laptop showing a connected network",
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

/* ---------- Office Network Solutions (copy word for word from the client brief) ---------- */

export const networkPage = {
  label: "Office Network Solutions",
  product: "Office Network Solution",
  title: "Better Networks. Better Business.",
  accent: "Better Business.",
  subtitle: "Complete Office Networking Solutions.",
  text: "We design, install and manage office network infrastructure to keep your teams, devices and business operations connected.",
  image: "/images/services/network-hero-rack.jpg",
  alt: "Neatly patched office network rack with a managed switch, and an engineer testing a cable beside it",
};

export const networkWhat = {
  title: "What Are Office Network Solutions?",
  accent: "Office Network Solutions?",
  paragraphs: [
    "Your office relies on multiple devices and systems working together every day. From computers and printers to servers, applications and business communication, everything needs a stable network to function smoothly.",
    "A well-designed office network connects all these devices through a reliable and secure infrastructure. At Amitel, we provide complete office networking solutions, including network planning, installation, configuration and ongoing support, based on your business requirements.",
  ],
  image: "/images/solutions/managed-ill-technician.jpg",
  alt: "Engineer testing equipment in a network rack",
};

export const networkGet = {
  title: "What You Get with Our Office Network Solutions",
  accent: "Office Network Solutions",
  items: [
    "Network Design & Planning",
    "Structured Cabling Solutions",
    "LAN & WAN Network Setup",
    "Router & Switch Configuration",
    "Secure Network Infrastructure",
    "Server & Device Connectivity",
    "Network Monitoring & Management",
    "Troubleshooting & Technical Support",
    "Network Expansion & Upgrades",
  ],
};

export const networkWhy = {
  title: "Why Choose Amitel for Office Network Solutions?",
  accent: "Office Network Solutions?",
  image: "/images/stock/data-center.jpg",
  alt: "Server racks with neatly patched network cables",
  items: [
    "Customised Network Design",
    "Complete Networking Solutions",
    "Reliable Network Infrastructure",
    "Secure Business Connectivity",
    "Scalable Network Architecture",
    "Expert Technical Support",
    "Single Point of Contact",
  ],
};

/* ---------- Security Solutions (copy word for word from the client brief) ---------- */

export const securityPage = {
  label: "Security Solutions",
  product: "Security Solution",
  title: "Smarter Security for Your Business",
  accent: "Your Business",
  subtitle: "Protect Your Network with Amitel",
  text: "Secure your business network, applications and devices with advanced firewall and managed security solutions.",
  image: "/images/services/security-hero-firewall.jpg",
  alt: "Engineer checking a security dashboard on a laptop beside a red firewall in the office network rack",
};

export const securityWhat = {
  title: "What Are Security Services?",
  accent: "Security Services?",
  paragraphs: [
    "Your business network faces security threats every day, from malware and ransomware to unauthorised access and data breaches. Basic network protection may not be enough to handle these risks.",
    "Amitel provides managed security solutions that help protect your business network, applications and devices. With next-generation firewall technology and advanced threat prevention, we help identify risks, control network access and keep your business data secure.",
  ],
  image: "/images/services/ill-monitoring-screen.jpg",
  alt: "Monitoring dashboard showing live network figures",
};

export const securityGet = {
  title: "What You Get with Our Security Solutions",
  accent: "Security Solutions",
  items: [
    "Next-Generation Firewall Solutions",
    "SD-WAN Solutions",
    "Intrusion Prevention System (IPS)",
    "Antivirus & Anti-Malware Protection",
    "Web & Content Filtering",
    "Application Control",
    "Secure VPN Access",
    "Threat Detection & Prevention",
    "Network Security Monitoring",
  ],
};

export const securityWhy = {
  title: "Why Choose Amitel for Security Solutions?",
  accent: "Security Solutions?",
  image: "/images/services/ill-fiber-switch.jpg",
  alt: "Fibre cables connected to a network switch",
  items: [
    "Advanced Threat Protection",
    "Real-Time Threat Detection",
    "Complete Network Visibility",
    "Centralised Security Management",
    "Protection Against Data Breaches",
    "Secure Remote Access",
    "Reduced Security Management Costs",
  ],
};

export const securityLayers = {
  title: "Complete Business Security",
  accent: "Business Security",
  items: [
    { title: "Secured Networking", text: "Protect your business network from external threats." },
    { title: "Secured Applications", text: "Keep business applications and data protected." },
    { title: "Secured Devices", text: "Add protection for connected business devices." },
    { title: "Secured Work Environment", text: "Enable employees to work securely from different locations." },
  ],
};
