// Company details, navigation and home-page content. Edit text here.
export const company = {
  name: "Planet Accounting Solutions",
  tagline: "AUTHORISED TALLY PARTNER · 5 STAR",
  address: "R-181, Sector 4, Airoli, Navi Mumbai – 400708",
  phones: ["+91-9004662559", "+91-9223300465"],
  email: "erp@planetsol.co.in", // all enquiry emails are drafted to this address
  supportEmail: "tally.support@planetsol.co.in",
  whatsapp: "919223300465",
  // ---- Used for Google's structured data (lib/seo.js). Leave a value empty until you have confirmed it. ----
  tallyDirectory: "https://tallysolutions.com/partners/planet-accounting-solutions/", // Tally's own listing: proof of partner status
  mapsUrl: "", // paste the "Share" link of your Google Business Profile here
  geo: null, // e.g. { lat: 19.15, lng: 72.99 }, copied from your Google Maps pin
  openingHours: [], // e.g. [{ days: ["Monday", "Tuesday"], opens: "10:00", closes: "19:00" }]
};

// Social media profiles: shown in the top bar, footer and mobile menu. Edit or remove links here.
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/planetaccountingsolutions/" },
  { name: "Facebook", href: "https://www.facebook.com/PlanetTallyPrime/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/planet-accoutung-9a2101240/" },
];

// WhatsApp links: the floating button and the "View details and pricing" button on each service card.
export const waLink = (message) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

// ---- Email drafts: every quote / price / query button opens a ready-made email to company.email ----
const buildBody = (lines) =>
  ["Hello Planet Accounting Solutions team,", "", ...lines, "", "Thank you,", "[Your name]", "[Company name]", "[Phone number]"].join("\r\n");

// Opens the visitor's mail app with the draft filled in
export const mailLink = (subject, lines) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody(lines))}`;

// Same draft, opened in Outlook on the web (Outlook.com / Microsoft 365)
export const outlookLink = (subject, lines) =>
  `https://outlook.office.com/mail/deeplink/compose?to=${company.email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody(lines))}`;

// Plain text of the draft, for the "Copy email text" option
export const draftText = (subject, lines) => `To: ${company.email}\r\nSubject: ${subject}\r\n\r\n${buildBody(lines)}`;

// Same draft, opened in Gmail on the web
export const gmailLink = (subject, lines) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody(lines))}`;

// Extra question added to the draft, depending on the service chosen in the quote form
export const serviceNotes = {
  "Tally Software Licence": "Single user or multi user, and is this a new licence or an upgrade? [ ]",
  "TallyPrime Cloud Access": "Number of users and approximate data size: [ ]",
  "Tally Software Services (TSS)": "TallyPrime serial number and current TSS expiry date: [ ]",
  "TallyPrime with WhatsApp": "WhatsApp Business number and expected monthly message volume: [ ]",
  "TallyPrime Server": "Number of users, number of locations, and whether you have a Gold licence: [ ]",
  "TallyDrive": "Storage required and current TSS status: [ ]",
  "Docs by Ira (TallyIra)": "TallyPrime release, TSS status and approximate invoices/statements per month: [ ]",
  "2FA in TallyPrime": "Number of Tally users and companies, and Silver or Gold licence: [ ]",
  "Customisation": "Please describe the report, invoice or workflow you need: [ ]",
  "Product Renewal": "Product name, serial number and expiry date: [ ]",
  "Tally Support or AMC": "TallyPrime release, number of users, and the problem or cover you need: [ ]",
  "Tally Integration": "Name of the other software and what should move between it and Tally: [ ]",
  "Tally Automation": "The repeated task you want to remove, and how often it is done: [ ]",
  "Tally Implementation": "Number of users, branches, and the software you use today: [ ]",
  "Data Migration": "Current software and version, number of companies, and years of data: [ ]",
  "Tally Data Recovery": "The error message, and the date of your last backup: [ ]",
  "Planet Cloud (Tally on Cloud)": "Number of users, licence type and any customisations: [ ]",
  "Tally Training": "Topics, number of people, and online or at your office: [ ]",
  "Custom App Development": "The one job the app must do, and who will use it: [ ]",
};
// Same idea for the product pages (keyed by page slug)
export const pageNotes = {
  tss: "TallyPrime serial number and current TSS expiry date: [ ]",
  cloud: "Number of users and approximate data size: [ ]",
  whatsapp: "WhatsApp Business number and expected monthly message volume: [ ]",
  server: "Number of users, locations and Gold licence status: [ ]",
  tallydrive: "Current TSS status and storage required: [ ]",
  "docs-by-ira": "TallyPrime release, TSS status and approximate invoices/statements per month: [ ]",
  "tally-2fa": "Number of Tally users and companies, and Silver or Gold licence: [ ]",
  transport: "Brief description of your transport business: [ ]",
  society: "Number of flats / members in the society: [ ]",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Planet AI", href: "/#ai" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  eyebrow: "Tally solutions that keep your business in orbit",
  title: "Tally software and accounting solutions in", // the main heading (H1): keep the service and the place in it
  highlight: "Mumbai and Navi Mumbai",
  text: "Planet Accounting Solutions is a 5 Star Tally partner in Airoli. We supply TallyPrime licences, cloud and TSS, and handle implementation, customisation, integration, training and support, with over 15 years of experience.",
  // Questions shown as buttons in the hero AI card
  questions: ["Which service do I need?", "What does TSS include?", "How much is Tally Cloud?", "Tell me about TallyDrive"],
};

export const stats = [
  { value: "3,600+", label: "Happy clients" },
  { value: "540+", label: "Projects done" },
  { value: "270+", label: "Annual contracts" },
];

export const about = {
  heading: "The best of Tally product solutions, with 15+ years of experience",
  paragraphs: [
    "With over 15 years of business experience we guide customers more appropriately. We have been associated with major companies in early years and carry significant experience in this area. Our positive initiation and innovative ideas have helped the firm grow quickly.",
    "Our Technical Team handles Online Support, Installation of Products, Implementation of Data, Data Synchronisation and Technical Training. Our Support Team is a key team, well acquainted with market operations.",
  ],
  points: ["5 Star Certified Partner", "Professional staff", "Awarded for best support", "Fair prices"],
};

// Each service card has a "View details and pricing" button that opens WhatsApp with this service named.
export const serviceMessage = (title) =>
  `Hello Planet Accounting Solutions, I am interested in "${title}". Please share the details and pricing.`;

export const services = [
  { title: "Planet Cloud Services", slug: "tally-on-cloud", text: "Get 24×7 support with scalable, secure Tally-on-Cloud services. Enjoy unlimited users, flexible upgrades, barcode printing, third-party app support, and dedicated account management, all with reliable data protection." },
  { title: "Planet Tally AMC", slug: "tally-amc", text: "Ensure your Tally software runs smoothly with Planet Tally AMC. Get regular updates, technical support, license renewal, and compliance with the latest tax and statutory regulations." },
  { title: "Tally Training", slug: "tally-training", text: "Gain hands-on experience with Tally software through expert-led training. Learn accounting, GST, payroll, and reporting skills to efficiently manage business finances." },
  { title: "Tally Data Recovery", slug: "tally-data-recovery", text: "Recover lost or corrupted Tally data quickly and safely. Our service ensures your financial records are restored accurately, minimizing downtime and maintaining business continuity." },
  { title: "Tally Customization", slug: "tally-customization", text: "Customize Tally software to match your business needs. From reports and invoices to workflows and modules, get personalized features that enhance efficiency and simplify accounting." },
  { title: "Tally API Integration", slug: "tally-integration", text: "Integrate Tally with other applications and systems using APIs. Automate data flow, streamline processes, and improve efficiency without manual intervention." },
  { title: "Customized App Development", slug: "custom-app-development", text: "Develop apps designed specifically for your business needs. From concept to deployment, get personalized features, seamless performance, and enhanced productivity." },
];

export const alsoProvide = ["ERP implementation", "Training on product usage", "Deployment across locations", "Software assurance", "Data migration", "Business advisory from a CA", "Integration with other products", "Invoice and PO customisation", "Annual maintenance contracts", "On-site support"];

export const testimonials = [
  { name: "Wine Enterprises", text: "Grateful for solving Tally data-entry slowness, application hangs and regular data corruption. Happy with a wonderful product, Tally.Server 9." },
  { name: "Drytech Processes (India) Pvt. Ltd.", text: "Successfully implemented Excise, Invoicing, Purchase Order Preparation and Multi Location Data Synchronization in Tally." },
  { name: "Ramanand Kidarnath International", text: "Fully satisfied by timely support and services. “Good work Team-Planet, Keep It Up.”" },
  { name: "Dighi Port Limited", text: "They kept our accounts team updated with the latest Tally features, and the services were prompt." },
];

// Options in the home-page quote form
export const quoteServices = ["Tally Software Licence", "TallyPrime Cloud Access", "Tally Software Services (TSS)", "TallyPrime with WhatsApp", "TallyPrime Server", "TallyDrive", "Docs by Ira (TallyIra)", "2FA in TallyPrime", "Customisation", "Product Renewal", "Tally Support or AMC", "Tally Integration", "Tally Automation", "Tally Implementation", "Data Migration", "Tally Data Recovery", "Planet Cloud (Tally on Cloud)", "Tally Training", "Custom App Development"];
export const quoteSizes = ["1 user", "2–5 users", "6–20 users", "20+ users"];

// Questions on the home page. Also sent to search engines as structured data, so keep answers short and true.
export const homeFaqs = [
  ["What does Planet Accounting Solutions do?", "We are a 5 Star Tally partner in Airoli, Navi Mumbai. We sell and renew TallyPrime licences and TSS, and provide implementation, customisation, integration, cloud, training, AMC and support."],
  ["Which areas do you serve?", "We visit businesses in [Navi Mumbai](/tally-partner-navi-mumbai), [Mumbai](/tally-partner-mumbai) and [Thane](/tally-partner-thane), and work remotely across [Maharashtra](/tally-partner-maharashtra) and the rest of [India](/tally-partner-india)."],
  ["Are you an authorised Tally partner?", "Yes. You can check our listing in the partner directory on tallysolutions.com, at the same Airoli address shown on this website."],
  ["How much does TallyPrime cost?", "TSS renewal starts at ₹4,500 a year and TallyPrime Cloud Access at ₹450 per user per month, plus GST. For licence prices, see our [TallyPrime price guide](/blog/tallyprime-price-guide) or ask for a quote."],
  ["Can you support us if we bought Tally from someone else?", "Yes. Share your serial number and the problem, and we will tell you how we can help. See [Tally support](/tally-support) and [Tally AMC](/tally-amc)."],
  ["How do I find a good Tally partner near me?", "Check the company in Tally’s partner directory, then ask who answers support calls, what the AMC excludes and whether customisation is done in-house. Our [guide](/blog/how-to-choose-tally-partner-india) has ten questions to ask."],
];
