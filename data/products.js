// Product, add-on and legal pages. Each page is { slug, title, summary, sections }.
// Section types: text | checks | features | pricing | faqs | cta   (rendered by components/PageSections.jsx)
// seoTitle / seoDescription = what Google shows. related = slugs linked at the bottom. quote = service preselected in the form.
// Prices are shown exactly as written here, so check them before publishing.

const tssFeatures = ["Free upgrades to all major release", "Connected Services for GST, Banking and WhatsApp Business", "Anytime, Anywhere Access to reports and TallyPrime", "Online Data Sync and consolidation"];
const tss = (name, price, hot) => ({ name, price, unit: "+18% GST", features: tssFeatures, button: "Renew Now", hot });

const cloudPacks = [
  ["Personal (For 1 User)", "600", "2 vCPU", "4 GB RAM", "5 GB Storage", "5 GB Backup Storage"],
  ["Regular (For 2 User)", "600", "2 vCPU", "5 GB RAM", "5 GB Storage", "5 GB Backup Storage", true],
  ["Regular Plus (For 4 User)", "450", "2 vCPU", "9 GB RAM", "10 GB Storage", "10 GB Backup Storage"],
  ["Regular Pro (For 8 User)", "450", "4 vCPU", "17 GB RAM", "20 GB Storage", "20 GB Backup Storage"],
  ["Performance (For 12 User)", "450", "8 vCPU", "32 GB RAM", "40 GB Storage", "40 GB Backup Storage"],
  ["Performance Plus (For 16 User)", "450", "8 vCPU", "32 GB RAM", "40 GB Storage", "40 GB Backup Storage"],
].map(([name, price, a, b, c, d, hot]) => ({ name, price, unit: "/user/month +18% GST", features: [a, b, c, d], button: "Buy Now", hot }));

export const products = [
  {
    slug: "tss", seoTitle: "Tally TSS Renewal Price: Silver, Gold, Auditor | Planet", seoDescription: "Renew Tally Software Services: Silver ₹4,500, Gold ₹13,500, Auditor ₹6,750 a year + GST. See what TSS includes and renew with a 5 Star Tally partner.", related: ["tally-amc", "tallydrive", "docs-by-ira", "whatsapp"], quote: "Tally Software Services (TSS)",
    title: "Tally Software Services (TSS)",
    summary: "Subscription for upgrades, connected GST, e-invoicing, e-way bills, remote access, data sync and banking services. From ₹4,500/year.",
    sections: [
      { type: "text", lead: true, text: "A software subscription for a collection of services that add great value to your TallyPrime, with the latest technology and statutory updates, upgrades, and connected features." },
      { type: "checks", heading: "Connected GST experience", items: ["Upload GSTR-1 and GSTR-3B data directly from TallyPrime", "File and sign GSTR-1 without visiting the GST portal", "Download and auto-reconcile GSTR-2A, 2B, 3B and 1 across periods and GSTINs", "Create ledgers by fetching GST details from the portal, singly or in bulk from Excel", "Verify GSTIN status and view a party’s return filing history"] },
      { type: "checks", heading: "E-invoices and e-way bills", items: ["Generate for a single, multiple or selected invoices", "Print IRN, QR code and e-way bill number automatically", "Generate e-way bill with the e-invoice or separately", "Exclusive e-way bill and e-invoice status report", "Extend, cancel and update e-way bill details online", "Offline generation for exigency cases"] },
      { type: "features", heading: "More in TSS", items: [
        ["TallyPrime with WhatsApp", "Share invoices, orders and reports as PDF, JPEG or Excel, with templates and an inbox."],
        ["Business reports anywhere", "View receivables, payables, stock, registers, P&L and balance sheet in a browser while data stays with you."],
        ["Digital payment request", "PayU and Razorpay integration, payment QR and links on invoices, and easy reconciliation."],
        ["Banking and payment", "Latest cheque formats and automatic bank reconciliation."],
        ["Online data synchronisation", "Consolidate head office and branch data on demand with control over direction."],
        ["Remote access", "Round-the-clock access, on-the-go entries, and audit access for your CA."],
        ["Product updates", "New enhancements and major releases with the latest statutory changes."],
      ] },
      { type: "pricing", heading: "Renew your TSS", note: "Prices exclude 18% GST.", groups: [
        { label: "1 year", tiers: [tss("Silver", "4,500"), tss("Gold", "13,500", true), tss("Auditor", "6,750")] },
        { label: "2 years", tiers: [tss("Silver", "8,100"), tss("Gold", "24,300", true), tss("Auditor", "12,150")] },
      ] },
    ],
  },
  {
    slug: "cloud", seoTitle: "TallyPrime Cloud Access: Price & User Packs | Planet", seoDescription: "TallyPrime Cloud Access on Oracle Cloud from ₹450 per user per month + GST. Compare packs for 1 to 16 users, security, backups and common questions.", related: ["tally-on-cloud", "server", "tss"], quote: "TallyPrime Cloud Access",
    title: "TallyPrime Cloud Access",
    summary: "24×7 cloud access on Oracle Cloud Infrastructure with dual-layer security and automatic backups. From ₹450 per user per month.",
    sections: [
      { type: "text", lead: true, text: "24×7 cloud access with unlimited usage. Reliable, secure, simple and affordable." },
      { type: "text", text: "Work with TallyPrime anytime, anywhere on Windows and Linux, or on macOS via a browser. Hosted on Oracle Cloud Infrastructure (OCI), it gives secure real-time collaboration, easy data access and hassle-free IT management." },
      { type: "features", items: [
        ["Access from anywhere", "Use web browsers or a virtual client, with your data protected on OCI."],
        ["Dual-layer security", "Tally.NET credentials plus a Secure PIN, resettable from the Virtual Client or SSP."],
        ["Self Service Portal", "Manage users, systems and backups from one intuitive portal."],
        ["Automatic encrypted backups", "Backed up from your first connection, stored in the cloud and restorable through SSP."],
        ["Selective data sharing", "Allowed, Disallowed, or Allowed in TallyPrime only, assigned to many users at once."],
        ["Effortless upgrades", "Access the latest release and earlier releases without extra support."],
        ["Integrated productivity tools", "View, edit and save documents with LibreOffice and handy accessories."],
        ["Affordable and scalable", "Plans that grow with your business."],
      ] },
      { type: "pricing", heading: "TallyPrime Cloud user packs", note: "Per user, per month, +18% GST. Available in 3, 6 and 12 months subscription periods.", groups: [{ tiers: cloudPacks }] },
      { type: "faqs", heading: "FAQs", items: [
        ["What is the cost of TallyPrime Cloud Access?", "Plans start from ₹450 per user per month depending on the pack. Message us for the best fit."],
        ["Can I buy only Cloud Access without a TallyPrime licence?", "Please ask our team to confirm the current eligibility for your setup."],
        ["How do I access this solution?", "Through a web browser or the virtual client, signing in with your Tally.NET credentials and Secure PIN."],
        ["What are the benefits of TallyPrime Cloud Access?", "Anywhere access, dual-layer security, automatic backups, selective data sharing and simple upgrades."],
      ] },
    ],
  },
  {
    slug: "whatsapp", seoTitle: "TallyPrime with WhatsApp: Price & Features | Planet", seoDescription: "Send invoices, statements and payment links from TallyPrime on WhatsApp. Subscription ₹1,300 a year + GST. See features, wallet recharges and FAQs.", related: ["tally-automation", "tss", "tally-integration"], quote: "TallyPrime with WhatsApp",
    title: "TallyPrime with WhatsApp",
    summary: "Share invoices, orders and reports from TallyPrime to WhatsApp, with payment links and an inbox. From ₹1,300/year.",
    sections: [
      { type: "text", lead: true, text: "Integrate WhatsApp with TallyPrime for instant and secure communication, starting at just ₹1,300/year." },
      { type: "features", items: [
        ["Quick document sharing", "Share invoices, orders and reports with a single click."],
        ["Bulk communication", "Share documents or message many customers at once."],
        ["Multiple formats", "PDF, JPEG and Excel."],
        ["Invoices to payment collection", "Embedded payment links and QR codes in invoices."],
        ["Ready-to-use templates", "Pre-defined, approved templates, personalised per party."],
        ["Dedicated inbox", "Manage all incoming customer messages in one WhatsApp inbox."],
      ] },
      { type: "pricing", heading: "Pricing", groups: [{ tiers: [
        { name: "Recharge wallet", price: "675", unit: "+18% GST", features: ["INR 675 + 18% GST (INR 122)", "Keeps your messaging running"], button: "Buy Now" },
        { name: "Recharge wallet", price: "2,700", unit: "+18% GST", features: ["INR 2,700 + 18% GST (INR 486)", "Best for high volumes"], button: "Buy Now", hot: true },
        { name: "Renew subscription", price: "1,300", unit: "/year +18% GST", features: ["INR 234 GST per year", "Active WhatsApp for Business subscription"], button: "Renew Now" },
      ] }] },
      { type: "faqs", heading: "FAQs", items: [
        ["Is customer support available?", "For integration support, contact pramod.tailor@planetsol.co.in or call +91 92233 00465."],
        ["Do I need additional software?", "No. You just need a WhatsApp for Business account."],
        ["Is there a limit on recipients?", "There is no limit to the number of recipients in a single document."],
        ["Is it secure for sensitive business data?", "The WhatsApp Business API prioritises data security, keeping your communication private and protected."],
      ] },
    ],
  },
  {
    slug: "server", seoTitle: "TallyPrime Server for 10+ Users: Features & Price | Planet", seoDescription: "TallyPrime Server gives growing teams faster multi-user access, secured data and session monitoring. Check whether it fits your business and ask for a price.", related: ["tallyprime-licence", "tally-on-cloud", "tally-implementation"], quote: "TallyPrime Server",
    title: "TallyPrime Server",
    summary: "Client-server architecture with high concurrency and monitoring for growing medium and large businesses.",
    sections: [
      { type: "text", lead: true, text: "Unleash the power of TallyPrime with a client-server architecture." },
      { type: "text", text: "TallyPrime Server offers data server capabilities over the Gold licence, giving greater concurrency, secured data access and advanced monitoring. It is an enterprise-class product for fast-growing medium and large businesses." },
      { type: "features", items: [
        ["High concurrency", "Multiple users load companies, save transactions, export, print, import and back up at once without downtime, on real-time data."],
        ["Secured by design", "Access data by server name, with backup and restore controlled by server-level permissions."],
        ["High reliability", "Keep recording transactions or viewing reports during backup, with zero downtime."],
        ["Process optimisation", "Monitor sessions, see who is logged in, and disconnect users when required."],
      ] },
      { type: "checks", heading: "Is it right for you?", items: ["You are a growing business with 10+ employees working simultaneously", "Many users share one data set and an administrator must manage access and monitor activity", "You have branches and a head office, with branch transactions consolidated at head office"] },
      { type: "text", heading: "Pricing", text: "For medium and large enterprises. TallyPrime Server works with a TallyPrime Gold licence." },
      { type: "cta", label: "Get price on WhatsApp", message: "I want pricing for TallyPrime Server" },
      { type: "faqs", heading: "FAQs", items: [
        ["Is it suitable for multiple users?", "Yes. If 10+ employees work simultaneously, it ensures multi-user access without slowdowns."],
        ["Can I control and monitor access?", "Yes. An administrator can manage access and monitor activity centrally."],
        ["Does it help with multiple branches?", "Yes, with consolidation to head office while local users keep working smoothly."],
        ["Is it the right fit?", "Ideal for multiple users needing seamless access, high reliability and secure data control."],
      ] },
    ],
  },
  {
    slug: "tallydrive", seoTitle: "TallyDrive: Cloud Backup for TallyPrime & Price | Planet", seoDescription: "Automatic cloud backup for TallyPrime. 1 GB free for single-user and 3 GB for multi-user licences with active TSS. More storage from ₹1,200 a year.", related: ["tss", "tally-data-recovery", "tally-on-cloud"], quote: "TallyDrive",
    title: "TallyDrive",
    summary: "Secure cloud backup for TallyPrime with up to 3 GB free with an active TSS.",
    sections: [
      { type: "text", lead: true, text: "Secure cloud backup for TallyPrime. Get up to 3 GB free with an active TSS." },
      { type: "features", items: [
        ["Automatic cloud backups", "Daily, weekly or monthly, with no manual effort."],
        ["Easy data recovery", "Restore the latest or any previous version."],
        ["Smart incremental backups", "Saves only changed data to cut time and storage."],
        ["Secure cloud storage", "Protected from local system failures."],
        ["Compressed and shareable", "Up to 10× compression for storage and sharing with your CA."],
      ] },
      { type: "pricing", heading: "Storage", groups: [{ tiers: [
        { name: "Free with active TSS", price: "1 GB", unit: "free", currency: "", features: ["Single-user TallyPrime", "3 GB for multi-user TallyPrime"], button: "Ask about TallyDrive" },
        { name: "Additional storage", price: "1,200", unit: "/year", features: ["10 GB", "Starting price per year"], button: "Buy Now", hot: true },
      ] }] },
      { type: "faqs", heading: "FAQs", items: [
        ["How do I back up to the cloud?", "Schedule automatic backups in TallyPrime and choose TallyDrive as the destination."],
        ["Is it safe?", "Yes. It uses secure cloud infrastructure to protect data from crashes and accidental loss."],
        ["Do I need TSS?", "Yes, an active TSS subscription is required."],
        ["Can I restore older backups?", "Yes, the latest or any previous version."],
        ["What if my TSS expires?", "Backups stay for 90 days, but backup and restore need TSS renewal."],
      ] },
    ],
  },
  {
    slug: "docs-by-ira", seoTitle: "Docs by Ira: AI Invoice Entry in TallyPrime | Planet", seoDescription: "Docs by Ira reads invoices and PDF bank statements in TallyPrime and prepares draft vouchers for your review. See packs, requirements and offer prices.", related: ["tally-automation", "tss", "tally-training"], quote: "Docs by Ira (TallyIra)",
    title: "Docs by Ira (TallyIra)",
    summary: "AI in TallyPrime that reads invoices and PDF bank statements and creates draft vouchers for you to review. From ₹500/year",
    sections: [
      { type: "text", lead: true, text: "Docs by Ira is Tally’s AI assistant built into TallyPrime. Upload purchase invoices, bills and PDF bank statements, and Ira reads them and prepares draft vouchers for you." },
      { type: "text", text: "Nothing is posted without you. Every voucher stays a draft until you review and accept it, so you save hours of manual typing while keeping full control of your books." },
      { type: "features", items: [
        ["Invoices to vouchers", "Reads invoices and bills and turns them into draft accounting vouchers."],
        ["Bank statements", "Processes PDF bank statements into entries ready for review."],
        ["Smart master mapping", "Searches your existing ledgers and stock items and maps extracted details to the right master."],
        ["Duplicate detection", "Flags documents that may already be recorded, so nothing is booked twice."],
        ["Exception highlighting", "Highlights values that need your attention before you accept a voucher."],
        ["You stay in control", "Review, edit and accept drafts. Nothing posts to your books automatically."],
      ] },
      { type: "checks", heading: "What you need", items: ["A valid TallyPrime licence (India)", "An active Tally Software Services (TSS) subscription", "TallyPrime Release 7.1 or later (not Educational Mode)"] },
      { type: "pricing", heading: "Limited-period offer: flat 50% off", note: "Prices exclude GST. Offer for a limited period. T&C apply.", groups: [{ tiers: [
        { name: "Regular Pack", was: "1,000", price: "500", unit: "+ GST", features: ["500 pages", "Valid for 1 year", "Just ₹1 per page"], button: "Grab the offer" },
        { name: "Unlimited Pack", was: "19,998", price: "9,999", unit: "+ GST", features: ["Unlimited pages", "Valid for 1 year", "No limits, no top-ups"], button: "Grab the offer", hot: true },
      ] }] },
      { type: "faqs", heading: "FAQs", items: [
        ["What is Docs by Ira?", "Tally’s AI feature in TallyPrime that reads invoices and PDF bank statements and creates draft vouchers for review."],
        ["Does it post entries on its own?", "No. Every voucher is a draft until you review and accept it."],
        ["How much does it cost?", "Limited-period offer: Regular Pack ₹500 + GST for 500 pages for 1 year, or Unlimited Pack ₹9,999 + GST for unlimited pages for 1 year."],
        ["Do I need TSS?", "Yes. An active TSS subscription and TallyPrime Release 7.1 or later are required."],
        ["Can it read handwritten or Excel files?", "It is designed for typed invoices, bills and PDF bank statements. Ask us about your document types before you buy."],
        ["Can you help me set it up?", "Yes. We upgrade your TallyPrime, renew TSS if needed, and train your team to use Docs by Ira."],
      ] },
    ],
  },
  {
    slug: "tally-2fa", seoTitle: "Two-factor Authentication (OTP) for TallyPrime | Planet", seoDescription: "Ask for a one-time code every time a company is opened in TallyPrime. Login report, email alerts and per-user control. 30-day free trial.", related: ["tally-support", "tallydrive", "tally-on-cloud"], quote: "2FA in TallyPrime",
    title: "Two-factor Authentication (2FA) in TallyPrime",
    summary: "No code, no company. A one-time code from the owner is needed every time anyone opens a company in TallyPrime. 30 days free trial.",
    sections: [
      { type: "text", lead: true, text: "No code. No company. Every time anyone opens a company in TallyPrime, a one-time code from the owner is required. A password alone is no longer enough." },
      { type: "features", heading: "How it works", items: [
        ["1. Staff opens a company", "Username and password, as usual."],
        ["2. Tally asks for a code", "From the owner’s authenticator app or email."],
        ["3. Opens and is recorded", "Who, which company, and when."],
      ] },
      { type: "features", heading: "Everything included", items: [
        ["OTP on every company open", "No code, no access. Even with the right password."],
        ["Authenticator app or email", "Google / Microsoft Authenticator, or a code by email. Either works."],
        ["Control per user", "Choose who needs a code, and who approves each user."],
        ["Owner login report", "Which user opened which company, how many times, with date and time. Excel download."],
        ["Instant email alerts", "On wrong attempts and on any change to OTP settings."],
        ["Locks after 3 wrong codes", "Tally closes itself and the owner is warned at once."],
        ["Works when internet is down", "An 8-digit emergency code keeps work moving."],
        ["Users can’t disable it", "Installed on your Tally account, not just the PC."],
        ["No change to your data", "Vouchers and ledgers never leave your Tally."],
        ["Hosted and supported by us", "Secure server, setup, training and updates included."],
      ] },
      { type: "checks", heading: "Works with", items: ["TallyPrime Silver and Gold"] },
      { type: "text", heading: "30 days FREE", text: "Full trial, set up by our team. Annual plans for every team size. Contact us for pricing or to book a free demo." },
      { type: "cta", label: "Book a free demo", message: "I want a free demo and pricing for 2FA in TallyPrime" },
      { type: "faqs", heading: "FAQs", items: [
        ["How much does it cost?", "Annual plans depend on your team size. Contact us for a quote. Every plan starts with a 30-day free trial."],
        ["Can my staff turn it off?", "No. It is installed on your Tally account, not just the PC, so users can’t disable it."],
        ["What if the internet is down?", "An 8-digit emergency code keeps work moving."],
        ["Does it touch my data?", "No. Vouchers and ledgers never leave your Tally."],
        ["Who sets it up?", "Our team sets it up, trains your users and keeps it updated."],
      ] },
    ],
  },
];

export const addons = [
  { slug: "transport", seoTitle: "Transport Module for TallyPrime | Planet", seoDescription: "Manage owned and hired vehicle expenses in TallyPrime with freight accounting, GST, TDS and transport details. Ask Planet for a demo and a price.", related: ["tally-customization", "tally-partner-thane", "tally-partner-navi-mumbai"], quote: "Customisation", title: "Transport Module", summary: "Manage owned and hired vehicle expenses in TallyPrime, including freight accounting, GST, TDS and transport details.", sections: [
    { type: "text", text: "Manage owned and hired vehicle expenses in TallyPrime, including freight accounting, GST, TDS and transport details for accurate reporting and compliance." },
    { type: "cta", label: "Request this add-on", message: "I want the Transport Module" } ] },
  { slug: "society", seoTitle: "Housing Society Accounting Module for Tally | Planet", seoDescription: "Housing society accounting in TallyPrime with automatic maintenance bill generation. Ask Planet Accounting Solutions, Navi Mumbai, for a demo and a price.", related: ["tally-customization", "tally-partner-navi-mumbai", "tally-training"], quote: "Customisation", title: "Housing Society Module", summary: "Maintain society accounting with auto bill generation and much more.", sections: [
    { type: "text", text: "Maintain society accounting with auto bill generation and much more." },
    { type: "cta", label: "Request this add-on", message: "I want the Housing Society Module" } ] },
];

// Draft legal text. Replace with your real policies after legal review.
const draft = { type: "note", text: "Draft text for your review. Please have it checked by your legal advisor before publishing." };
export const legal = [
  { slug: "terms", seoTitle: "Terms of Service | Planet Accounting Solutions", seoDescription: "Terms for Tally licences, cloud, AMC, training, customisation and support from Planet Accounting Solutions, Airoli, Navi Mumbai.", title: "Terms of service", sections: [draft,
    { type: "text", heading: "Services", text: "Planet Accounting Solutions provides Tally licences, cloud, AMC, training, customisation and support as agreed in each quotation." },
    { type: "text", heading: "Payments and renewals", text: "Fees, renewal dates and scope are confirmed in writing before work begins." },
    { type: "text", heading: "Support", text: "Support is provided during business hours by phone, online and on-site where contracted." }] },
  { slug: "refund", seoTitle: "Refund Policy | Planet Accounting Solutions", seoDescription: "How refunds work for Tally licences, training, customisation and cloud services bought from Planet Accounting Solutions.", title: "Refund policy", sections: [draft,
    { type: "text", heading: "Licences", text: "Licences issued by Tally Solutions follow the vendor’s own terms." },
    { type: "text", heading: "Services", text: "Refund eligibility for training, customisation and cloud services depends on work delivered and is agreed in the quotation." }] },
  { slug: "privacy", seoTitle: "Privacy Policy | Planet Accounting Solutions", seoDescription: "What details Planet Accounting Solutions collects when you ask for a quote or support, and how we use them.", title: "Privacy policy", sections: [draft,
    { type: "text", heading: "What we collect", text: "Details you share when requesting a quote or support, such as name, company, phone and email." },
    { type: "text", heading: "How we use it", text: "To respond, deliver services and send updates you ask for. We do not sell personal data." }] },
];

export const allPages = [...products, ...addons, ...legal];
