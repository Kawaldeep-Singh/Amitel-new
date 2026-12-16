/*
 * About page copy supplied by the client ("About Us" brief), shared by both designs.
 * Keep these strings word for word (one grammar fix: "We specialises" is "We specialise").
 * The counter, core services, client logos, "Why Amitel?" and "Let's Connect" reuse the home page copy in client.ts.
 */

export const aboutHero = {
  label: "About Us",
  h1: "Who We Are",
  /* The H1 split for display. Joined with a space, the parts are exactly h1. */
  h1Parts: { before: "Who", accent: "We Are" },
  h2: "Your Business Connectivity Partner.",
  text: "We specialise in business internet, Internet Leased Lines and advanced networking solutions. We take the time to understand your business requirements and deliver connectivity solutions that truly work for you.",
};

export const aboutStory = {
  label: "About Amitel",
  title: "More Than an Internet Provider, A Partner in Business Connectivity",
  paragraphs: [
    "At Amitel, we understand that internet connectivity is more than just being online. It is the backbone of modern business operations.",
    "We specialise in Internet Leased Lines and business connectivity solutions, helping organisations choose the right technology based on their unique requirements.",
    "Our approach starts with understanding your business, your network needs and the challenges you face. From dedicated internet connectivity to Managed Wi-Fi, SD-WAN and value-added services, we bring the expertise and solutions to keep your business connected, productive and ready for what’s next.",
  ],
  /* Last paragraph of the section, set large as its closing statement. */
  closing: "At Amitel, we don't believe in one-size-fits-all connectivity. We believe in solutions that work for your business.",
};

/* Heading above the core services, which are the same ones as on the home page. */
export const aboutExpertise = {
  label: "Our Expertise",
  title: "Specialised Solutions. Built Around Your Business.",
  /* Part of the title set in the accent style. */
  accent: "Built Around Your Business.",
};

export const aboutVision = {
  title: "Our Vision",
  statement: "To Be the First Choice for Business Connectivity.",
  text: "To become a trusted connectivity partner for businesses by delivering reliable solutions and building lasting relationships.",
};

export const aboutMission = {
  title: "Our Mission",
  statement: "To Connect Businesses with the Right Solutions.",
  text: "To understand every business's needs and provide reliable internet and networking solutions that help them grow.",
};
