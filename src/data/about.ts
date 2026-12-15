/*
 * About page copy, shared by both designs.
 * Rewritten from https://amitel.in/about-us.php: same facts, shorter and plainer. No claims beyond that page and the client brief.
 */

export const aboutHero = {
  title: "Your partner for managed internet leased lines.",
  /* The title split for display. Joined with spaces, the parts are exactly title. */
  parts: { before: "Your partner for", accent: "managed internet", after: "leased lines." },
  text: "Amitel gives businesses dedicated, high-speed internet, set up around what each one needs and supported 24×7.",
};

export const aboutStory = {
  label: "About Us",
  text: "Your work depends on your connection. So we plan it around your business, keep it running once it is live, and pick up when you call, day or night. You get on with your work. We look after the line.",
};

/* From the client brief ("Why Amitel?" and "Our Commitment"). */
export const aboutFacts = [
  { value: "99.95%", label: "Guaranteed uptime" },
  { value: "10 Gbps", label: "Maximum speed" },
  { value: "3 days", label: "Fast delivery" },
  { value: "24×7", label: "Support availability" },
];

export const aboutExpertise = {
  title: "Our expertise",
  text: "Leased lines are what we do. Our team brings together specialists from each part of the job, so the person working on your connection knows it well.",
  points: [
    { title: "Skilled specialists", text: "Professionals who each excel in their own field, working as one team." },
    { title: "Solutions made to fit", text: "We design around your requirements instead of handing you a standard package." },
    { title: "Up to date", text: "We follow industry trends, new technology and best practice, and put them to use for you." },
  ],
};

export const aboutVision = {
  title: "Our vision",
  text: "To lead our industry through innovation and exceptional service, and to open new possibilities for our clients.",
};

export const aboutMission = {
  title: "Our mission",
  text: "To serve our clients well, empower our team, and contribute to a better future through our work.",
};

export const aboutWhy = {
  title: "Why choose us",
  items: [
    { title: "Reliable internet with 24×7 support", text: "When the internet stops, work stops. We keep you connected, and if something does go wrong, our team is there at any hour to fix it.", image: "/images/why/support.jpg", alt: "Team working together on laptops around a table" },
    { title: "Network reimagined", text: "We use newer technology to build networks that are more agile, more efficient and more secure.", image: "/images/journey/fiber-real.jpg", alt: "Yellow fiber cables plugged into a network panel" },
    { title: "Committed service levels", text: "Our service level agreements spell out the performance you can expect. We monitor your connection continuously to keep to them.", image: "/images/journey/core-real.jpg", alt: "Network equipment in a server rack" },
    { title: "Digital excellence", text: "We keep improving the solutions we offer, so your business is ready for whatever it needs to do online next.", image: "/images/journey/office-real-alt.jpg", alt: "Modern office with glass-walled rooms" },
  ],
};
