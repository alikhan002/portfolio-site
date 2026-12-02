// All copy lives here, taken from "Heebah Ali — Home Page Copy". Images come from work.json (see import-work.mjs).
// TODO marks facts the copy doc left in [SQUARE BRACKETS]: fill them in before going live.
import work from "./work.json";

export const person = {
  first: "HEEBAH", last: "ALI", role: "Senior Graphic Designer", place: "Brooklyn, New York",
  mail: "hello@example.com", // TODO: real email
  chip: ["Hi, I'm Heebah.", "Scroll to discover"], // the two lines typed beside the pointer in the hero
  links: { upwork: "#", linkedin: "#", behance: "#" }, // TODO: real profile links
};
export const roles = ["Brand Identity", "Packaging", "Editorial & Books"];
export const statement = [["Your brand", "deserves"], ["more", "than", "another"], ["pretty", "design."]];
// three pieces standing on the yellow stage, left to right
export const stage = [work.poster[3], work["book-cover"][5], work.poster[10]];
export const footerArt = "/designer.svg"; // pixel-art character, assembled from squares in the footer

const pick = (key, title) => work[key].find((p) => p.title.startsWith(title)).src;
export const servicesIntro = "Five ways I can help, whether you need one label or an entire brand.";
export const services = [
  { name: "Brand Identity", image: pick("branding", "Maison"), text: "A brand people recognise at a glance. I start with your audience and positioning, then build the logo, colour, type and voice into a system your whole team can use with confidence.", tags: "Brand strategy · Logo suite · Colour & type · Brand guidelines" },
  // TODO: no packaging images were shared, so this card shows a branding sheet for now
  { name: "Packaging Design", image: pick("branding", "Solera"), text: "Packaging that earns its place on the shelf. I design labels, boxes and full product ranges that stand out in a crowded aisle and arrive at the printer ready to go.", tags: "Labels · Boxes & cartons · Range design · Print-ready dielines" },
  { name: "Editorial & Books", image: pick("book-cover", "The Salt Orchard"), text: "Pages people want to keep. From magazines and catalogues to book covers and interiors, I set type and image so the content is easy and enjoyable to read.", tags: "Magazines · Catalogues · Book covers · Interior layout" },
  { name: "Marketing & Print", image: pick("print-collateral", "Real Estate"), text: "Collateral that sells, not just informs. Flyers, brochures, posters and social assets designed to match your brand and drive a clear next step.", tags: "Brochures · Flyers · Posters · Social media" },
  // TODO: no web or deck images were shared, so this card shows a poster for now
  { name: "Web & Pitch Decks", image: pick("poster", "NEXT WAVE"), text: "Landing pages and presentations that make your case in minutes, with a clear story, clean layouts and charts people actually understand.", tags: "Landing pages · Website design · Investor decks · Templates" },
];

export const stats = [["6+", "Years designing"], ["400+", "Projects delivered"]]; // TODO: add ["[NUMBER]+", "Clients served"]
// one gallery per shared folder; slug is the page address, key the folder in work.json
export const works = [
  { slug: "branding", key: "branding", title: "Brand Identity", line: "Complete identity systems built to scale with your business.", tags: "Strategy · Logo suites · Guidelines · Launch kits", cols: 2 },
  { slug: "logos", key: "logo", title: "Logos", line: "Marks that are simple, ownable and built to last.", tags: "Wordmarks · Monograms · Emblems · Icons", cols: 3 },
  { slug: "books", key: "book-cover", title: "Books", line: "Covers that stop the scroll and interiors that read beautifully.", tags: "Covers · Interiors · Poetry · Children's books", cols: 4 },
  { slug: "posters", key: "poster", title: "Posters", line: "Collateral that sells, not just informs.", tags: "Exhibitions · Festivals · Travel · Typography", cols: 4 },
  { slug: "print", key: "print-collateral", title: "Print & Editorial", line: "Layouts that make people want to keep reading.", tags: "Flyers · Brochures · Catalogues · Annual reports", cols: 3 },
].map((w) => ({ ...w, items: work[w.key], cover: work[w.key][0].src }));

export const beats = ["Start with the why.", "Shape it with craft.", "Ship it with care."];
export const strip = ["Branding", "Packaging", "Logos", "Editorial", "Books", "Web", "Illustration"];

export const about = {
  image: pick("branding", "Kestrel"),
  lead: "For more than six years I've helped founders and teams turn products, ideas and ambitious concepts into brands with real presence.",
  text: [
    "From a first logo sketch to a finished shelf-ready box, I design complete visual systems that look considered, work hard and stay consistent everywhere your brand shows up.",
    "I'm a senior graphic designer in Brooklyn who believes a brand should feel as good as it looks. Over 400 projects, I've worked with emerging CPG brands, small businesses and established companies ready for their next chapter. What they share is a need to be noticed for the right reasons.",
    "I work equal parts instinct and intention. I ask a lot of questions, sketch more ideas than I show, and only present what I can explain.", // TODO: add the personal line
  ],
};
export const philosophy = {
  intro: "Trends change every season. These three principles don't.",
  rows: [
    ["Clarity over clutter", "If it doesn't help the message, it goes. Simple designs are remembered."],
    ["Built to last", "I design for the brand you'll be in five years, not just for launch day."],
    ["Made for real people", "Every choice is tested against one question: will your customer feel it?"],
  ],
};
export const process = {
  intro: "Clear timelines, regular updates and no surprises on the invoice.",
  rows: [
    ["Discover", "A kickoff call and short brief to learn your goals, audience and competitors."],
    ["Define", "A clear creative direction and moodboard we agree on before design begins."],
    ["Design", "Two to three distinct concepts, each presented with the thinking behind it."],
    ["Refine", "Focused revision rounds on your chosen direction until every detail is right."],
    ["Deliver", "Organised final files, guidelines and print-ready artwork, ready to use."],
  ],
};
export const toolkit = [
  ["Design", ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Figma", "Procreate"]],
  ["Production", ["Adobe Acrobat (print prep)", "Dimension or mockup tools", "Canva (client templates)", "Google Slides & PowerPoint"]],
];
// TODO: testimonials are left out until real Upwork quotes are added (the copy doc says never to invent them)
export const faq = [
  ["What do you specialise in?", "Brand identity and packaging, plus the print, editorial, web and illustration work that supports them."],
  ["Can you design a full brand from scratch?", "Yes. I can take you from naming direction and logo through to guidelines, packaging and launch assets."],
  ["Do you work on rebrands?", "Often. I keep what your customers already recognise and modernise the rest, so you don't lose equity."],
  ["How long does a project take?", "It depends on the scope, and packaging depends on the number of products. You'll get a timeline before we start."], // TODO: add the week counts
  ["Will my files be print-ready?", "Yes. You'll receive print-ready PDFs with dielines, plus editable source files and web formats."],
  ["Do you work with clients outside New York?", "Yes, most of my clients are remote. I'm happy to work across time zones and keep you updated throughout."],
];
export const closing = {
  lead: "Have a brand worth building?", headline: ["Let's make it", "unforgettable"],
  text: "Tell me about your product, your audience and your deadline. I'll reply within one business day with next steps.",
  note: "Taking on a limited number of projects each month.",
};
