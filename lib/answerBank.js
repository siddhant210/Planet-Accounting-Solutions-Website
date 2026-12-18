// Planet AI instant answers: questions answered straight from this file, without waiting for Gemini.
// Each topic has example questions (`q`) and an answer in English (`en`), and where written, Hindi (`hi`) and Marathi (`mr`).
// A visitor's question is matched against the examples by shared words, so different wordings still match.
// To add a topic, copy one block and change the examples and the answer. Keep prices the same as data/products.js.
import { company } from "@/data/site";

const P1 = company.phones[1];
const MAIL = company.email;
const SUPPORT = company.supportEmail;

// Extra question wordings generated for a product name, so short questions like "tss price" or "drive kya hai" match too
const about = (...names) => names.flatMap((n) => [`what is ${n}`, `tell me about ${n}`, `${n} details`, `explain ${n}`, `${n} kya hai`, `${n} information`, `${n} features`, `what does ${n} do`, `${n} benefits`, `about ${n}`]);
const price = (...names) => names.flatMap((n) => [`${n} price`, `how much is ${n}`, `${n} cost`, `${n} rate`, `${n} charges`, `${n} kitne ka hai`, `${n} ki price`, `${n} plans`, `${n} pricing`, `${n} fees`, `${n} किंमत`, `${n} कीमत`]);

export const bank = [
  // ---------- Greetings and company ----------
  { q: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "namaste", "namaskar", "नमस्ते", "नमस्कार", "hii", "helo", "hi there", "hello planet ai"],
    en: "Hello! I’m Planet AI. Ask me about TallyPrime, TSS, cloud, WhatsApp, TallyDrive, Docs by Ira, 2FA, pricing or our services.",
    hi: "नमस्ते! मैं Planet AI हूँ। TallyPrime, TSS, क्लाउड, WhatsApp, TallyDrive, Docs by Ira, 2FA, कीमत या हमारी सेवाओं के बारे में पूछिए।",
    mr: "नमस्कार! मी Planet AI आहे. TallyPrime, TSS, क्लाउड, WhatsApp, TallyDrive, Docs by Ira, 2FA, किंमत किंवा आमच्या सेवांबद्दल विचारा." },
  { q: ["thanks", "thank you", "thank you so much", "thx", "ok thanks", "great thanks", "dhanyavad", "shukriya", "धन्यवाद", "शुक्रिया", "आभार", "ok", "okay", "got it", "ok thank you"],
    en: "You’re welcome! Ask anything else, or tap “Email our team” for a person to reply.",
    hi: "आपका स्वागत है! कुछ और पूछिए, या किसी व्यक्ति से जवाब के लिए “Email our team” दबाइए।",
    mr: "आपले स्वागत आहे! आणखी काही विचारा, किंवा व्यक्तीकडून उत्तरासाठी “Email our team” दाबा." },
  { q: ["contact number", "phone number", "how to contact you", "call you", "your mobile number", "whatsapp number", "email id", "your email", "contact details", "how can i reach you", "customer care number", "helpline", "talk to someone", "speak to a person", "call me back", "sales number", "contact kaise kare", "संपर्क", "फोन नंबर", "नंबर दो", "ईमेल"],
    en: `Call ${company.phones.join(" or ")}, WhatsApp ${P1}, or email ${MAIL}. For support, ${SUPPORT}.`,
    hi: `${company.phones.join(" या ")} पर कॉल करें, ${P1} पर WhatsApp करें, या ${MAIL} पर ईमेल करें। सपोर्ट के लिए ${SUPPORT}।`,
    mr: `${company.phones.join(" किंवा ")} वर कॉल करा, ${P1} वर WhatsApp करा, किंवा ${MAIL} वर ईमेल करा. सपोर्टसाठी ${SUPPORT}.` },
  { q: ["where is your office", "office address", "address", "location", "where are you located", "which city", "are you in navi mumbai", "airoli office", "visit your office", "office kaha hai", "पता", "ऑफिस कहाँ है", "पत्ता", "ऑफिस कुठे आहे", "do you serve mumbai", "near me"],
    en: `Our office is at ${company.address}. We support clients across Mumbai and Navi Mumbai, and online anywhere.`,
    hi: `हमारा ऑफिस ${company.address} में है। हम मुंबई और नवी मुंबई में और ऑनलाइन कहीं भी सपोर्ट देते हैं।`,
    mr: `आमचे ऑफिस ${company.address} येथे आहे. आम्ही मुंबई, नवी मुंबईत आणि ऑनलाइन कुठेही सपोर्ट देतो.` },
  { q: ["who are you", "about your company", "about planet accounting solutions", "are you authorised tally partner", "are you a tally partner", "how many years experience", "how many clients", "why choose you", "is planet genuine", "company profile", "5 star partner", "certified partner", "आप कौन हैं", "तुम्ही कोण आहात", "experience"],
    en: "Planet Accounting Solutions is a 5-star authorised Tally partner in Navi Mumbai with 15+ years of experience, 3,600+ happy clients, 540+ projects and 270+ annual contracts.",
    hi: "Planet Accounting Solutions नवी मुंबई का 5-स्टार अधिकृत Tally पार्टनर है: 15+ वर्ष का अनुभव, 3,600+ संतुष्ट ग्राहक, 540+ प्रोजेक्ट और 270+ वार्षिक कॉन्ट्रैक्ट।",
    mr: "Planet Accounting Solutions हा नवी मुंबईतील 5-स्टार अधिकृत Tally पार्टनर आहे: 15+ वर्षांचा अनुभव, 3,600+ समाधानी ग्राहक, 540+ प्रोजेक्ट आणि 270+ वार्षिक कॉन्ट्रॅक्ट." },
  { q: ["which service do i need", "what services do you provide", "what do you offer", "list of products", "what all products you have", "tell me what all products you have", "your services", "all services", "help me choose", "suggest a product", "what should i buy", "products list", "कौन सी सेवा चाहिए", "कोणती सेवा हवी", "सेवाएँ", "सेवा", "products and services"],
    en: "Products: TSS, TallyPrime Cloud Access, TallyPrime with WhatsApp, TallyPrime Server, TallyDrive, Docs by Ira and 2FA in TallyPrime. Services: Planet Cloud, AMC, training, data recovery, customisation, API integration and app development. Quick guide: slow or corrupted Tally → Data Recovery; remote work → Cloud; GST and e-invoicing → TSS; customer messages → WhatsApp; backups → TallyDrive; invoice entry → Docs by Ira; login security → 2FA.",
    hi: "प्रोडक्ट: TSS, TallyPrime Cloud Access, TallyPrime with WhatsApp, TallyPrime Server, TallyDrive, Docs by Ira और 2FA। सेवाएँ: Planet Cloud, AMC, ट्रेनिंग, डेटा रिकवरी, कस्टमाइज़ेशन, API इंटीग्रेशन और ऐप डेवलपमेंट। Tally धीमा या करप्ट → Data Recovery; रिमोट काम → Cloud; GST और ई-इनवॉइस → TSS; ग्राहकों को मैसेज → WhatsApp; बैकअप → TallyDrive; इनवॉइस एंट्री → Docs by Ira; लॉगिन सुरक्षा → 2FA।",
    mr: "प्रोडक्ट: TSS, TallyPrime Cloud Access, TallyPrime with WhatsApp, TallyPrime Server, TallyDrive, Docs by Ira आणि 2FA. सेवा: Planet Cloud, AMC, ट्रेनिंग, डेटा रिकव्हरी, कस्टमायझेशन, API इंटिग्रेशन आणि ॲप डेव्हलपमेंट. Tally स्लो किंवा करप्ट → Data Recovery; रिमोट काम → Cloud; GST आणि ई-इनव्हॉइस → TSS; ग्राहकांना मेसेज → WhatsApp; बॅकअप → TallyDrive; इनव्हॉइस एंट्री → Docs by Ira; लॉगिन सुरक्षा → 2FA." },
  { q: ["get a quote", "send me quotation", "i want a quote", "price list", "pricing", "how much does it cost", "what are your prices", "rates", "book a demo", "free demo", "i want demo", "quotation please", "कोटेशन", "डेमो", "rate card"],
    en: "Prices are on each product page. For a quote or free demo, use the quote form on this page (we reply within 24 hours), WhatsApp " + P1 + " or email " + MAIL + ".",
    hi: "हर प्रोडक्ट पेज पर कीमतें दी हैं। कोटेशन या फ्री डेमो के लिए इस पेज का कोट फ़ॉर्म भरें (24 घंटे में जवाब), " + P1 + " पर WhatsApp करें या " + MAIL + " पर ईमेल करें।",
    mr: "प्रत्येक प्रोडक्ट पेजवर किंमती दिल्या आहेत. कोटेशन किंवा फ्री डेमोसाठी या पेजवरील कोट फॉर्म भरा (24 तासांत उत्तर), " + P1 + " वर WhatsApp करा किंवा " + MAIL + " वर ईमेल करा." },

  // ---------- TSS ----------
  { q: [...about("tss", "tally software services", "tally subscription"), "what does tss include", "tss benefits", "what happens if tss expires", "is tss compulsory", "do i need tss", "tss meaning", "टीएसएस क्या है", "टीएसएस"],
    en: "TSS (Tally Software Services) adds connected GST (upload and file GSTR-1/3B, auto-reconcile 2A/2B), e-invoices and e-way bills, TallyPrime with WhatsApp, reports in a browser, payment links and QR codes, automatic bank reconciliation, data sync, remote access and all product updates. Renewal starts at ₹4,500/year + 18% GST.",
    hi: "TSS (Tally Software Services) में कनेक्टेड GST (GSTR-1/3B अपलोड और फाइल, 2A/2B ऑटो-रिकंसाइल), ई-इनवॉइस और ई-वे बिल, WhatsApp, ब्राउज़र में रिपोर्ट, पेमेंट लिंक और QR, ऑटो बैंक रिकंसिलिएशन, डेटा सिंक, रिमोट एक्सेस और सभी अपडेट मिलते हैं। रिन्यूअल ₹4,500/वर्ष + 18% GST से।",
    mr: "TSS (Tally Software Services) मध्ये कनेक्टेड GST (GSTR-1/3B अपलोड आणि फाइल, 2A/2B ऑटो-रिकन्साइल), ई-इनव्हॉइस आणि ई-वे बिल, WhatsApp, ब्राउझरमध्ये रिपोर्ट, पेमेंट लिंक आणि QR, ऑटो बँक रिकन्सिलिएशन, डेटा सिंक, रिमोट ॲक्सेस आणि सर्व अपडेट मिळतात. रिन्यूअल ₹4,500/वर्ष + 18% GST पासून." },
  { q: [...price("tss", "tss renewal", "tally renewal", "tss silver", "tss gold", "tss auditor"), "tss 2 year price", "tss for 2 years", "renew tss cost", "silver renewal", "gold renewal", "auditor tss", "टीएसएस कीमत", "रिन्यूअल कीमत"],
    en: "TSS renewal (+18% GST): 1 year: Silver ₹4,500, Gold ₹13,500, Auditor ₹6,750. 2 years: Silver ₹8,100, Gold ₹24,300, Auditor ₹12,150.",
    hi: "TSS रिन्यूअल (+18% GST): 1 वर्ष: Silver ₹4,500, Gold ₹13,500, Auditor ₹6,750। 2 वर्ष: Silver ₹8,100, Gold ₹24,300, Auditor ₹12,150।",
    mr: "TSS रिन्यूअल (+18% GST): 1 वर्ष: Silver ₹4,500, Gold ₹13,500, Auditor ₹6,750. 2 वर्षे: Silver ₹8,100, Gold ₹24,300, Auditor ₹12,150." },
  { q: ["how to renew tss", "renew my tss", "tss renew process", "tss expired what to do", "my tss expired", "renew tally", "tss renewal kaise kare", "tss renew online", "renew subscription", "tss expiry date", "टीएसएस रिन्यू कैसे करें", "tss renew karna hai"],
    en: `Message us on WhatsApp ${P1} or email ${MAIL} with your TallyPrime serial number and we renew your TSS. After renewal, open F1 > Settings > License > Manage License and press F5 (Update) to refresh the expiry date.`,
    hi: `अपना TallyPrime सीरियल नंबर ${P1} पर WhatsApp करें या ${MAIL} पर ईमेल करें, हम TSS रिन्यू कर देंगे। रिन्यूअल के बाद F1 > Settings > License > Manage License में F5 (Update) दबाएँ।`,
    mr: `तुमचा TallyPrime सीरियल नंबर ${P1} वर WhatsApp करा किंवा ${MAIL} वर ईमेल करा, आम्ही TSS रिन्यू करू. रिन्यूअलनंतर F1 > Settings > License > Manage License मध्ये F5 (Update) दाबा.` },

  // ---------- TallyPrime Cloud Access ----------
  { q: [...about("tally cloud", "tallyprime cloud", "tallyprime cloud access", "tally on cloud", "cloud access", "oracle cloud tally"), "can i use tally from anywhere", "tally on mac", "tally in browser", "access tally remotely", "tally online", "work from home tally", "is cloud secure", "cloud backup", "क्लाउड", "क्लाउड क्या है"],
    en: "There are two cloud options. (1) TallyPrime Cloud Access: Tally’s official cloud on Oracle Cloud (OCI): 24×7 access from Windows, Linux or a Mac browser, dual-layer security (Tally.NET login + Secure PIN), automatic encrypted backups and a self-service portal. From ₹450 per user per month + 18% GST. (2) Planet Cloud Services: our own Tally-on-Cloud in a secure Windows environment with your own licence, priced on request.",
    hi: "दो क्लाउड विकल्प हैं। (1) TallyPrime Cloud Access: Oracle Cloud पर Tally का आधिकारिक क्लाउड: Windows, Linux या Mac ब्राउज़र से 24×7 एक्सेस, दोहरी सुरक्षा (Tally.NET लॉगिन + Secure PIN), ऑटो एन्क्रिप्टेड बैकअप। ₹450 प्रति यूज़र प्रति माह + 18% GST से। (2) Planet Cloud Services: सुरक्षित Windows वातावरण में हमारा अपना Tally-on-Cloud, आपके लाइसेंस के साथ, कीमत पूछने पर।",
    mr: "दोन क्लाउड पर्याय आहेत. (1) TallyPrime Cloud Access: Oracle Cloud वरील Tally चे अधिकृत क्लाउड: Windows, Linux किंवा Mac ब्राउझरमधून 24×7 ॲक्सेस, दुहेरी सुरक्षा (Tally.NET लॉगिन + Secure PIN), ऑटो एन्क्रिप्टेड बॅकअप. ₹450 प्रति युजर प्रति महिना + 18% GST पासून. (2) Planet Cloud Services: सुरक्षित Windows वातावरणात आमचे स्वतःचे Tally-on-Cloud, तुमच्या लायसन्ससह, किंमत विचारल्यावर." },
  { q: [...price("tally cloud", "tallyprime cloud", "cloud access", "cloud", "cloud pack", "tally on cloud"), "how much is tally cloud", "cloud per user price", "cloud monthly charges", "cloud for 2 users", "cloud for 4 users", "cloud for 8 users", "क्लाउड कीमत", "क्लाउड किंमत"],
    en: "TallyPrime Cloud Access packs (per user per month + 18% GST): Personal (1 user) and Regular (2 users) ₹600; Regular Plus (4 users), Regular Pro (8 users), Performance (12 users) and Performance Plus (16 users) ₹450. Available for 3, 6 or 12 months.",
    hi: "TallyPrime Cloud Access पैक (प्रति यूज़र प्रति माह + 18% GST): Personal (1 यूज़र) और Regular (2 यूज़र) ₹600; Regular Plus (4), Regular Pro (8), Performance (12) और Performance Plus (16 यूज़र) ₹450। 3, 6 या 12 महीने के लिए।",
    mr: "TallyPrime Cloud Access पॅक (प्रति युजर प्रति महिना + 18% GST): Personal (1 युजर) आणि Regular (2 युजर) ₹600; Regular Plus (4), Regular Pro (8), Performance (12) आणि Performance Plus (16 युजर) ₹450. 3, 6 किंवा 12 महिन्यांसाठी." },
  { q: [...about("planet cloud", "planet cloud services", "your own cloud"), ...price("planet cloud"), "can i use my tdl on cloud", "tdl on cloud", "do i need my own licence for cloud", "silver licence on cloud", "multi user cloud", "ransomware protection", "windows cloud tally", "barcode printing on cloud"],
    en: "Planet Cloud Services is our own Tally-on-Cloud: open it in a browser and work in Tally from anywhere, 24×7. It runs in a hardened Windows environment behind a firewall with SSL encryption, and users can’t reach the data files directly. You use your own Tally licence (multi-user needs Gold), and TDL customisations work. Pricing on request.",
    hi: "Planet Cloud Services हमारा अपना Tally-on-Cloud है: ब्राउज़र में खोलकर कहीं से भी 24×7 काम करें। यह फ़ायरवॉल के पीछे सुरक्षित Windows वातावरण में SSL एन्क्रिप्शन के साथ चलता है। आपका अपना Tally लाइसेंस लगता है (मल्टी-यूज़र के लिए Gold), TDL चलते हैं। कीमत पूछने पर।",
    mr: "Planet Cloud Services हे आमचे स्वतःचे Tally-on-Cloud आहे: ब्राउझरमध्ये उघडून कुठूनही 24×7 काम करा. हे फायरवॉलमागे सुरक्षित Windows वातावरणात SSL एन्क्रिप्शनसह चालते. तुमचे स्वतःचे Tally लायसन्स लागते (मल्टी-युजरसाठी Gold), TDL चालतात. किंमत विचारल्यावर." },

  // ---------- WhatsApp ----------
  { q: [...about("tally whatsapp", "tallyprime with whatsapp", "whatsapp integration", "whatsapp"), "send invoice on whatsapp", "share invoice whatsapp from tally", "bulk whatsapp from tally", "whatsapp inbox tally", "payment link on whatsapp", "do i need whatsapp business", "व्हाट्सऐप", "व्हॉट्सॲप"],
    en: "TallyPrime with WhatsApp lets you send invoices, orders and reports (PDF, JPEG or Excel) in one click or in bulk, add payment links and QR codes, use ready templates and manage replies in one inbox. You need a WhatsApp Business account. ₹1,300/year + 18% GST.",
    hi: "TallyPrime with WhatsApp से इनवॉइस, ऑर्डर और रिपोर्ट (PDF, JPEG या Excel) एक क्लिक में या बल्क में भेजें, पेमेंट लिंक और QR जोड़ें, टेम्पलेट इस्तेमाल करें और जवाब एक इनबॉक्स में देखें। WhatsApp Business अकाउंट चाहिए। ₹1,300/वर्ष + 18% GST।",
    mr: "TallyPrime with WhatsApp ने इनव्हॉइस, ऑर्डर आणि रिपोर्ट (PDF, JPEG किंवा Excel) एका क्लिकमध्ये किंवा बल्कमध्ये पाठवा, पेमेंट लिंक आणि QR जोडा, टेम्पलेट वापरा आणि उत्तरे एका इनबॉक्समध्ये पाहा. WhatsApp Business अकाउंट हवे. ₹1,300/वर्ष + 18% GST." },
  { q: [...price("whatsapp", "tally whatsapp", "whatsapp subscription", "whatsapp wallet", "whatsapp recharge"), "wallet recharge amount", "recharge whatsapp wallet", "whatsapp renewal price", "व्हाट्सऐप कीमत"],
    en: "TallyPrime with WhatsApp: subscription ₹1,300/year + 18% GST. Wallet recharges: ₹675 + 18% GST or ₹2,700 + 18% GST (for high volumes).",
    hi: "TallyPrime with WhatsApp: सब्सक्रिप्शन ₹1,300/वर्ष + 18% GST। वॉलेट रिचार्ज: ₹675 + 18% GST या ₹2,700 + 18% GST (ज़्यादा मैसेज के लिए)।",
    mr: "TallyPrime with WhatsApp: सबस्क्रिप्शन ₹1,300/वर्ष + 18% GST. वॉलेट रिचार्ज: ₹675 + 18% GST किंवा ₹2,700 + 18% GST (जास्त मेसेजसाठी)." },

  // ---------- Server ----------
  { q: [...about("tally server", "tallyprime server"), ...price("tally server", "tallyprime server"), "many users at same time", "10 users tally", "tally server for 15 users", "is tally server good for many users", "multi user slow", "concurrent users", "head office and branches", "tally for large company", "सर्वर", "सर्व्हर"],
    en: "TallyPrime Server works on a Gold licence and suits growing businesses with 10+ people working at once: high concurrency without slowdowns, server-level access control, backups with zero downtime and live monitoring of who is logged in. Pricing on request.",
    hi: "TallyPrime Server, Gold लाइसेंस पर चलता है और 10+ लोगों के एक साथ काम करने वाले बिज़नेस के लिए है: बिना धीमेपन के ज़्यादा यूज़र, सर्वर-लेवल एक्सेस कंट्रोल, बिना रुकावट बैकअप और लॉग-इन यूज़र की निगरानी। कीमत पूछने पर।",
    mr: "TallyPrime Server, Gold लायसन्सवर चालतो आणि 10+ लोक एकाच वेळी काम करणाऱ्या बिझनेससाठी आहे: स्लो न होता जास्त युजर, सर्व्हर-लेव्हल ॲक्सेस कंट्रोल, न थांबता बॅकअप आणि लॉग-इन युजरवर लक्ष. किंमत विचारल्यावर." },

  // ---------- TallyDrive ----------
  { q: [...about("tallydrive", "tally drive", "tally backup", "cloud backup"), ...price("tallydrive", "tally drive", "backup storage"), "how much free storage", "free backup with tss", "automatic backup tally", "restore old backup", "what if tss expires backup", "बैकअप", "बॅकअप"],
    en: "TallyDrive is secure cloud backup for TallyPrime: automatic daily, weekly or monthly backups, incremental and compressed, restorable to any earlier version. Free with active TSS: 1 GB (single-user) or 3 GB (multi-user). Extra 10 GB from ₹1,200/year. Needs active TSS; backups stay 90 days if TSS lapses.",
    hi: "TallyDrive, TallyPrime का सुरक्षित क्लाउड बैकअप है: रोज़, साप्ताहिक या मासिक ऑटो बैकअप, किसी भी पुराने वर्ज़न पर रिस्टोर। सक्रिय TSS के साथ मुफ्त: 1 GB (सिंगल-यूज़र) या 3 GB (मल्टी-यूज़र)। अतिरिक्त 10 GB ₹1,200/वर्ष से।",
    mr: "TallyDrive हे TallyPrime चे सुरक्षित क्लाउड बॅकअप आहे: रोज, साप्ताहिक किंवा मासिक ऑटो बॅकअप, कोणत्याही जुन्या व्हर्जनवर रिस्टोअर. सक्रिय TSS सोबत मोफत: 1 GB (सिंगल-युजर) किंवा 3 GB (मल्टी-युजर). अतिरिक्त 10 GB ₹1,200/वर्ष पासून." },

  // ---------- Docs by Ira ----------
  { q: [...about("docs by ira", "ira", "tally ira", "tallyira", "tally ai", "ai in tally"), "invoice to voucher automatically", "scan purchase bill into tally", "pdf bank statement to tally", "automatic data entry tally", "ai data entry", "does ira post entries automatically", "ira requirements", "which release for ira", "docs by ira needs tss", "इरा"],
    en: "Docs by Ira is Tally’s AI in TallyPrime: it reads invoices, bills and PDF bank statements and prepares draft vouchers, maps them to your ledgers and items, and flags duplicates. Nothing posts until you review it. Needs a TallyPrime licence, active TSS and Release 7.1 or later.",
    hi: "Docs by Ira, TallyPrime में Tally का AI है: यह इनवॉइस, बिल और PDF बैंक स्टेटमेंट पढ़कर ड्राफ्ट वाउचर बनाता है, लेजर और आइटम से मिलाता है और डुप्लिकेट पकड़ता है। आपके देखे बिना कुछ पोस्ट नहीं होता। TallyPrime लाइसेंस, सक्रिय TSS और Release 7.1+ चाहिए।",
    mr: "Docs by Ira हे TallyPrime मधील Tally चे AI आहे: ते इनव्हॉइस, बिल आणि PDF बँक स्टेटमेंट वाचून ड्राफ्ट व्हाउचर बनवते, लेजर आणि आयटमशी जुळवते आणि डुप्लिकेट पकडते. तुम्ही तपासल्याशिवाय काहीही पोस्ट होत नाही. TallyPrime लायसन्स, सक्रिय TSS आणि Release 7.1+ हवे." },
  { q: [...price("docs by ira", "ira", "tally ira", "tallyira", "ira pages", "ira unlimited"), "ira offer", "ira 500 pages", "ira regular pack", "ira unlimited pack", "50% off ira"],
    en: "Docs by Ira limited-period offer (flat 50% off): Regular Pack ₹500 + GST (was ₹1,000) for 500 pages for 1 year, just ₹1 per page. Unlimited Pack ₹9,999 + GST (was ₹19,998) for unlimited pages for 1 year. T&C apply.",
    hi: "Docs by Ira सीमित ऑफर (50% छूट): Regular Pack ₹500 + GST (पहले ₹1,000), 500 पेज, 1 वर्ष, सिर्फ ₹1 प्रति पेज। Unlimited Pack ₹9,999 + GST (पहले ₹19,998), असीमित पेज, 1 वर्ष। शर्तें लागू।",
    mr: "Docs by Ira मर्यादित ऑफर (50% सूट): Regular Pack ₹500 + GST (आधी ₹1,000), 500 पेज, 1 वर्ष, फक्त ₹1 प्रति पेज. Unlimited Pack ₹9,999 + GST (आधी ₹19,998), अमर्यादित पेज, 1 वर्ष. अटी लागू." },

  // ---------- 2FA ----------
  { q: [...about("2fa", "two factor authentication", "2fa in tally", "2fa in tallyprime", "tally otp", "otp login tally"), "what is 2fa in tally prime", "secure tally login", "stop staff opening company", "otp to open company", "login report tally", "who opened my company", "can staff disable 2fa", "google authenticator tally", "tally security", "टू फैक्टर"],
    en: "2FA in TallyPrime: every time anyone opens a company, a one-time code from the owner’s authenticator app or email is needed, so a password alone isn’t enough. You get per-user control, an owner login report (who opened which company, when; Excel download), instant email alerts, a lock after 3 wrong codes and an 8-digit emergency code when the internet is down. Users can’t disable it, and your data never leaves Tally. Works with Silver and Gold.",
    hi: "TallyPrime में 2FA: कोई भी कंपनी खोले तो मालिक के ऑथेंटिकेटर ऐप या ईमेल का वन-टाइम कोड चाहिए, सिर्फ पासवर्ड काफी नहीं। हर यूज़र का कंट्रोल, मालिक के लिए लॉगिन रिपोर्ट (Excel), तुरंत ईमेल अलर्ट, 3 गलत कोड पर लॉक, और इंटरनेट बंद होने पर 8-अंकों का इमरजेंसी कोड। यूज़र इसे बंद नहीं कर सकते। Silver और Gold दोनों पर चलता है।",
    mr: "TallyPrime मध्ये 2FA: कोणीही कंपनी उघडली की मालकाच्या ऑथेंटिकेटर ॲप किंवा ईमेलचा वन-टाइम कोड लागतो, फक्त पासवर्ड पुरेसा नाही. प्रत्येक युजरचे नियंत्रण, मालकासाठी लॉगिन रिपोर्ट (Excel), त्वरित ईमेल अलर्ट, 3 चुकीच्या कोडवर लॉक, आणि इंटरनेट बंद असताना 8-अंकी इमर्जन्सी कोड. युजर ते बंद करू शकत नाहीत. Silver आणि Gold दोन्हीवर चालते." },
  { q: [...price("2fa", "2fa in tally", "tally otp", "two factor authentication"), "2fa free trial", "2fa 30 days free", "2fa demo", "2fa annual plan"],
    en: "2FA in TallyPrime comes with a 30-day free trial set up by our team, then annual plans for every team size. For pricing or a free demo, call " + P1 + " or email " + MAIL + ".",
    hi: "TallyPrime 2FA के साथ हमारी टीम द्वारा सेटअप किया 30 दिन का फ्री ट्रायल, फिर हर टीम साइज़ के लिए वार्षिक प्लान। कीमत या फ्री डेमो के लिए " + P1 + " पर कॉल करें या " + MAIL + " पर ईमेल करें।",
    mr: "TallyPrime 2FA सोबत आमच्या टीमने सेटअप केलेली 30 दिवसांची फ्री ट्रायल, नंतर प्रत्येक टीम साइजसाठी वार्षिक प्लान. किंमत किंवा फ्री डेमोसाठी " + P1 + " वर कॉल करा किंवा " + MAIL + " वर ईमेल करा." },

  // ---------- Licences ----------
  { q: ["buy tally", "buy tallyprime", "new tally licence", "tally licence price", "tallyprime price", "tally silver price", "tally gold price", "purchase tally software", "tally software cost", "new licence", "tally license cost", "tallyprime licence", "single user tally", "multi user tally", "टैली खरीदना", "लाइसेंस", "लायसन्स"],
    en: `We sell new TallyPrime licences: Silver (single user) and Gold (multi-user). For today’s price and any offers, use the quote form, WhatsApp ${P1} or email ${MAIL}.`,
    hi: `हम नए TallyPrime लाइसेंस देते हैं: Silver (सिंगल यूज़र) और Gold (मल्टी-यूज़र)। आज की कीमत और ऑफर के लिए कोट फ़ॉर्म भरें, ${P1} पर WhatsApp करें या ${MAIL} पर ईमेल करें।`,
    mr: `आम्ही नवीन TallyPrime लायसन्स देतो: Silver (सिंगल युजर) आणि Gold (मल्टी-युजर). आजची किंमत आणि ऑफरसाठी कोट फॉर्म भरा, ${P1} वर WhatsApp करा किंवा ${MAIL} वर ईमेल करा.` },
  { q: ["silver vs gold", "difference between silver and gold", "silver or gold which is better", "what is gold licence", "what is silver licence", "gold licence users", "can many users use silver", "upgrade silver to gold", "silver to gold upgrade", "convert silver to gold", "multi user licence", "सिल्वर गोल्ड फर्क"],
    en: "Silver is a single-user licence; Gold is multi-user, for several people on a network. To upgrade Silver to Gold you pay the difference: ask us and we do it for you, or use the Tally Customer Hub.",
    hi: "Silver सिंगल-यूज़र लाइसेंस है; Gold मल्टी-यूज़र है, नेटवर्क पर कई लोगों के लिए। Silver से Gold अपग्रेड में अंतर की राशि लगती है: हमें बताइए, हम कर देंगे।",
    mr: "Silver हे सिंगल-युजर लायसन्स आहे; Gold मल्टी-युजर आहे, नेटवर्कवर अनेक लोकांसाठी. Silver वरून Gold अपग्रेडसाठी फरकाची रक्कम लागते: आम्हाला सांगा, आम्ही करून देऊ." },

  // ---------- Services ----------
  { q: [...about("amc", "tally amc", "planet tally amc", "annual maintenance contract", "support contract"), ...price("amc", "tally amc"), "do you give support", "tally support", "on site support", "remote support tally", "need technical support", "एएमसी", "सपोर्ट"],
    en: "Planet Tally AMC keeps Tally running smoothly: regular updates, technical support (phone, online and on-site), licence renewal and compliance with the latest tax rules. Price depends on users and visits: ask for a quote.",
    hi: "Planet Tally AMC से Tally सुचारु चलता है: नियमित अपडेट, तकनीकी सपोर्ट (फोन, ऑनलाइन और ऑन-साइट), लाइसेंस रिन्यूअल और नए टैक्स नियमों का पालन। कीमत यूज़र और विज़िट पर निर्भर: कोटेशन माँगें।",
    mr: "Planet Tally AMC ने Tally सुरळीत चालते: नियमित अपडेट, तांत्रिक सपोर्ट (फोन, ऑनलाइन आणि ऑन-साइट), लायसन्स रिन्यूअल आणि नवीन टॅक्स नियमांचे पालन. किंमत युजर आणि व्हिजिटवर अवलंबून: कोटेशन मागा." },
  { q: [...about("tally training", "training", "tally course", "gst training"), ...price("tally training", "tally course"), "learn tally", "teach my staff tally", "payroll training", "do you train staff", "tally classes", "ट्रेनिंग", "प्रशिक्षण", "टैली सीखना"],
    en: "Tally Training: hands-on, expert-led training in accounting, GST, payroll and reporting in TallyPrime, for owners and staff. Ask us for the schedule and fees.",
    hi: "Tally ट्रेनिंग: TallyPrime में अकाउंटिंग, GST, पेरोल और रिपोर्टिंग की प्रैक्टिकल ट्रेनिंग, मालिक और स्टाफ के लिए। समय और फीस के लिए हमसे पूछिए।",
    mr: "Tally ट्रेनिंग: TallyPrime मध्ये अकाउंटिंग, GST, पेरोल आणि रिपोर्टिंगची प्रॅक्टिकल ट्रेनिंग, मालक आणि स्टाफसाठी. वेळापत्रक आणि फीसाठी आम्हाला विचारा." },
  { q: [...about("data recovery", "tally data recovery"), "tally data corrupted", "recover tally data", "lost tally data", "tally crashed", "tally is slow", "tally hangs", "tally very slow and hangs", "tally slow", "tally hang problem", "tally not opening", "company not opening", "data corruption", "restore deleted data", "रिकवरी", "डेटा करप्ट", "टैली धीमा", "टैली स्लो"],
    en: "Tally Data Recovery: we recover lost or corrupted Tally data quickly and safely and fix slowness and hangs. First take a backup, update to the latest release and try Alt+Y > Repair. If it still fails, call " + P1 + " and our team will restore it.",
    hi: "Tally Data Recovery: हम खोया या करप्ट Tally डेटा जल्दी और सुरक्षित वापस लाते हैं और धीमापन ठीक करते हैं। पहले बैकअप लें, नवीनतम रिलीज़ पर अपडेट करें और Alt+Y > Repair आज़माएँ। फिर भी न चले तो " + P1 + " पर कॉल करें।",
    mr: "Tally Data Recovery: आम्ही हरवलेला किंवा करप्ट Tally डेटा लवकर आणि सुरक्षित परत आणतो आणि स्लोनेस दूर करतो. आधी बॅकअप घ्या, नवीनतम रिलीजवर अपडेट करा आणि Alt+Y > Repair करून पाहा. तरीही न झाल्यास " + P1 + " वर कॉल करा." },
  { q: [...about("tally customization", "customisation", "tdl", "custom report"), ...price("customization", "customisation", "tdl development"), "custom invoice format", "change invoice format", "po format customization", "add field in tally", "custom report in tally", "tally module development", "कस्टमाइज़ेशन", "कस्टम रिपोर्ट"],
    en: "Tally Customisation: custom invoices, PO formats, reports, workflows and modules (TDL) built for your business. Ready add-ons include the Transport Module and Housing Society Module. Tell us what you need for a quote.",
    hi: "Tally कस्टमाइज़ेशन: आपके बिज़नेस के लिए कस्टम इनवॉइस, PO फॉर्मेट, रिपोर्ट, वर्कफ़्लो और मॉड्यूल (TDL)। तैयार ऐड-ऑन: Transport Module और Housing Society Module। कोटेशन के लिए ज़रूरत बताइए।",
    mr: "Tally कस्टमायझेशन: तुमच्या बिझनेससाठी कस्टम इनव्हॉइस, PO फॉरमॅट, रिपोर्ट, वर्कफ्लो आणि मॉड्यूल (TDL). तयार ॲड-ऑन: Transport Module आणि Housing Society Module. कोटेशनसाठी गरज सांगा." },
  { q: [...about("tally api", "api integration", "tally integration"), "connect tally with my software", "integrate tally with website", "integrate tally with erp", "sync tally with ecommerce", "tally automation", "connect tally to crm", "इंटीग्रेशन"],
    en: "Tally API Integration: we connect TallyPrime with your other apps, websites and systems so data flows automatically, without manual entry. Share your setup for a quote.",
    hi: "Tally API इंटीग्रेशन: हम TallyPrime को आपके दूसरे ऐप, वेबसाइट और सिस्टम से जोड़ते हैं ताकि डेटा अपने आप आए-जाए। कोटेशन के लिए अपना सेटअप बताइए।",
    mr: "Tally API इंटिग्रेशन: आम्ही TallyPrime ला तुमच्या इतर ॲप, वेबसाइट आणि सिस्टमशी जोडतो, म्हणजे डेटा आपोआप जातो-येतो. कोटेशनसाठी तुमचा सेटअप सांगा." },
  { q: [...about("app development", "customized app development", "mobile app"), "build an app for my business", "custom software development", "do you make apps", "ऐप डेवलपमेंट"],
    en: "Customized App Development: apps designed for your business, from concept to deployment, with the features you need. Tell us your idea for a quote.",
    hi: "कस्टम ऐप डेवलपमेंट: आपके बिज़नेस के लिए ऐप, आइडिया से लॉन्च तक, आपकी ज़रूरत के फीचर के साथ। कोटेशन के लिए अपना आइडिया बताइए।",
    mr: "कस्टम ॲप डेव्हलपमेंट: तुमच्या बिझनेससाठी ॲप, कल्पनेपासून लॉन्चपर्यंत, तुमच्या गरजेच्या फीचरसह. कोटेशनसाठी तुमची कल्पना सांगा." },
  { q: [...about("transport module", "transport software", "vehicle expense"), "transport business tally", "freight accounting", "truck expenses in tally", "ट्रांसपोर्ट"],
    en: "Transport Module: manage owned and hired vehicle expenses in TallyPrime, with freight accounting, GST, TDS and transport details for accurate reports. Ask us for a demo.",
    hi: "Transport Module: TallyPrime में अपने और किराए के वाहनों का खर्च, फ्रेट अकाउंटिंग, GST, TDS और ट्रांसपोर्ट विवरण संभालें। डेमो के लिए पूछिए।",
    mr: "Transport Module: TallyPrime मध्ये स्वतःच्या आणि भाड्याच्या वाहनांचा खर्च, फ्रेट अकाउंटिंग, GST, TDS आणि ट्रान्सपोर्ट तपशील सांभाळा. डेमोसाठी विचारा." },
  { q: [...about("housing society module", "society software", "society accounting"), "society maintenance bills", "society billing tally", "cooperative housing society accounts", "सोसायटी"],
    en: "Housing Society Module: society accounting in TallyPrime with automatic maintenance bill generation and more. Ask us for a demo.",
    hi: "Housing Society Module: TallyPrime में सोसायटी अकाउंटिंग, मेंटेनेंस बिल अपने आप बनते हैं। डेमो के लिए पूछिए।",
    mr: "Housing Society Module: TallyPrime मध्ये सोसायटी अकाउंटिंग, मेंटेनन्स बिल आपोआप तयार होतात. डेमोसाठी विचारा." },

  // ---------- TallyPrime help: licence ----------
  { q: ["how to activate tally licence", "activate tallyprime", "activate new licence", "licence activation", "activate license", "activation steps", "install and activate tally"],
    en: "Activate a new licence from the TallyPrime startup screen: choose Activate New License, pick single-site or multi-site, and enter your serial number, activation key and Tally.NET email. Need help? Call " + P1 + "." },
  { q: ["check licence validity", "check tss validity", "when does my tss expire", "how to see tss expiry", "licence details", "see serial number", "where is serial number", "manage license"],
    en: "Check licence and TSS validity in TallyPrime: F1 (Help) > Settings > License > Manage License." },
  { q: ["tss renewed but not updated", "tss renewed still showing expired", "expiry date not updated", "update licence after renewal", "renewal not reflecting"],
    en: "If TSS was renewed but the expiry hasn’t changed: F1 > Settings > License > Manage License > F5 (Update), then enter your Tally.NET credentials." },
  { q: ["move licence to new computer", "transfer licence", "shift tally to new pc", "new computer tally licence", "surrender licence", "reinstall tally on new laptop", "format pc tally licence", "windows upgrade tally licence"],
    en: "To move a licence, surrender it on the old computer first, then activate on the new one. If the old PC is gone, reactivate on the new one and choose surrender-and-reactivate. For an OS upgrade you don’t need to surrender: just reactivate after." },
  { q: ["educational mode", "tally in educational mode", "why tally showing educational mode", "licence went to educational", "educational version problem", "tally educational mode fix", "एजुकेशनल मोड"],
    en: "Educational mode usually means the PC hasn’t gone online for 30 days or lost its connection to the licence server. Connect to the internet, check the Tally Gateway Server name/IP, and on client PCs check the network (wired LAN is better than Wi-Fi). VPN access to a licence isn’t supported." },
  { q: ["use silver licence from another pc", "use licence from network", "access licence over network", "share silver licence on lan", "configure licence server"],
    en: "Close TallyPrime on the licensed PC, then on the other PC: F1 > Settings > License > Manage License > F4 (Use License From Network) > configure manually with that PC’s name/IP and port. Only one user at a time on Silver." },
  { q: ["forgot tally.net password", "reset tally net password", "tally net password", "forgot tally password", "tally.net login problem"],
    en: "Reset your Tally.NET password: F1 > Settings > Manage License > Alt+R (Reset Password), or use Forgot password on the Tally customer portal." },
  { q: ["tally erp 9 to tallyprime", "can i use erp 9 licence in prime", "upgrade erp 9", "tally erp 9 still available", "erp9 licence", "migrate erp 9 to prime"],
    en: "A Tally.ERP 9 licence works in TallyPrime with a valid TSS; Tally.ERP 9 itself is no longer sold. Migrate data with Alt+Y (Data) > Migrate. We can do the upgrade for you." },
  { q: ["tally blocked by firewall", "connected services not working", "allow tally in firewall", "licence server not connecting", "tally internet not working"],
    en: "If the licence or connected services fail, allow TallyPrime through Windows Firewall and check the internet connection, then retry." },

  // ---------- TallyPrime help: errors and data ----------
  { q: ["memory access violation", "mav error", "tally memory access violation on startup", "mav when opening tally", "tally crash on open", "memory access violation error"],
    en: "Memory Access Violation on opening TallyPrime: often a faulty printer driver or corrupted data. Restart the Print Spooler service, set ‘Load companies on startup’ to No, disable TDL add-ons, then repair the data. If it happens while loading a company, restore a backup or run repair; our Data Recovery team can help." },
  { q: ["mav while printing", "tally crashes when printing", "printing error tally", "cannot print from tally", "printer problem tally"],
    en: "MAV while printing: check the printer is online, try another printer, or reinstall the printer driver." },
  { q: ["error code 0", "error 0 opening company", "tranmgr 900", "tranmgr file 1 kb"],
    en: "Error Code 0 on opening a company usually means TranMgr.900 is damaged (1 KB). Restore an earlier backup, or call us for data recovery." },
  { q: ["error code 32", "error 32 tally", "files locked by antivirus", "tally antivirus problem"],
    en: "Error Code 32: the data files are locked by antivirus, ransomware protection or backup software. Exclude the TallyPrime data folder in those tools." },
  { q: ["unable to read message for update", "tmessage tsf", "message for update error"],
    en: "‘Unable to read message for update’: TMESSAGE.TSF in the data folder is damaged. Delete it if it is 0–1 KB, otherwise move it out of the folder." },
  { q: ["record insertion failure", "data files damaged", "how to repair data", "repair tally data", "rewrite data tally", "data repair", "company data damaged"],
    en: "For ‘record insertion failure’ or ‘data files damaged’: take a backup, update to the latest TallyPrime release, then Alt+Y > Repair. If simple repair fails, use advanced repair or ask our Data Recovery team." },
  { q: ["migrate data", "data migration to new release", "how to migrate data tallyprime", "update tally release", "upgrade to latest release", "latest tallyprime release"],
    en: "Migrate data to Release 3.0 or later with Alt+Y (Data) > Migrate. Update every client and server PC to the same release. Our team can do it for you." },
  { q: ["data not visible on other pc", "shared data not showing", "company not visible on network", "tally data on another computer", "multi user data folder sharing"],
    en: "Data not visible on another PC in a shared setup is usually Windows sharing: share the data folder with access rights and turn off password-protected sharing." },

  // ---------- TallyPrime help: import ----------
  { q: ["import from excel", "excel import tally", "import data from excel", "import vouchers from excel", "excel to tally", "import masters excel"],
    en: "TallyPrime can import from Excel when the layout is row-wise (one row per record). Vertical layouts for price lists or payroll aren’t supported, and bank transactions can’t be imported from Excel. Each voucher’s debit and credit totals must match." },
  { q: ["import rounding off", "round off in excel import", "amount not rounded after import"],
    en: "Excel import doesn’t round automatically: add a round-off ledger column (ledger name, amount, Dr/Cr) to the file and map it." },
  { q: ["voucher totals do not match", "import error totals", "debit credit not matching import"],
    en: "‘Voucher totals do not match’: in the Excel file, the debit and credit totals of each voucher must be equal." },
  { q: ["imported vouchers uncertain", "import uncertain transactions gst", "imported invoices in uncertain"],
    en: "Imported vouchers land in GST ‘Uncertain Transactions’ when party GSTIN, state or address is missing. Include complete party details in the file." },

  // ---------- TallyPrime help: GST ----------
  { q: ["uncertain transactions", "gstr 1 uncertain", "how to fix uncertain transactions", "gstr uncertain vouchers", "gst return mismatch"],
    en: "Fix GST uncertain transactions by updating what’s missing: party GST details, tax ledger, taxability type, HSN/SAC or rate. Fix party-wise, with Multi Alter, by ledger or stock item, or voucher by voucher." },
  { q: ["marked for deletion on portal", "voucher marked for deletion", "gstr 1 marked for deletion"],
    en: "‘Marked for Deletion on Portal’ appears when GSTIN, party, GST amount or voucher number changed, or the voucher was deleted after upload. Correct the cause and re-upload." },
  { q: ["duplicate voucher number", "duplicate invoice number gst", "duplicate document number"],
    en: "Duplicate voucher or document numbers: renumber the voucher, or change numbering in the voucher type." },
  { q: ["gstr 1 upload failed", "file could not be uploaded", "gst upload error", "gstr upload error", "cannot upload gstr 1"],
    en: "If a GST file can’t be uploaded: take a backup, update to the latest release, correct masters and read the error report. Common causes: invalid UQC, inactive GSTIN, wrong state code, HSN mismatch, missing invoice number, IGST vs CGST/SGST conflict, or invoice date before registration." },
  { q: ["file gstr 1 from tally", "upload gstr 3b from tally", "file gst return from tally", "gst filing in tally", "connected gst", "gstr 2b reconciliation", "reconcile gstr 2a", "gstr 2b in tally"],
    en: "With active TSS, TallyPrime uploads GSTR-1 and GSTR-3B directly, files and signs GSTR-1 without the portal, and downloads and auto-reconciles GSTR-2A/2B/3B/1 across periods and GSTINs." },

  // ---------- TallyPrime help: e-invoice and e-way bill ----------
  { q: ["duplicate irn", "irn already generated", "duplicate irn error", "get irn info"],
    en: "Duplicate IRN: within 72 hours use Get IRN Info to fetch it. Otherwise record the voucher with a new number, remove the old IRN and regenerate, or issue a credit note." },
  { q: ["cancel e invoice", "how to cancel einvoice", "e invoice cancellation", "cancel irn"],
    en: "Cancel an e-invoice within 24 hours of generation: mark it for cancellation in the e-Invoice voucher register, then send it from the Exchange menu." },
  { q: ["generate e invoice", "how to generate e invoice in tally", "e invoice in tallyprime", "einvoice tally", "irn qr code print"],
    en: "With active TSS, TallyPrime generates e-invoices for one, many or selected invoices and prints the IRN, QR code and e-way bill number automatically. Without TSS only offline JSON export works." },
  { q: ["enable e way bill", "how to generate e way bill", "e way bill in tally", "eway bill tallyprime", "generate ewaybill"],
    en: "Enable e-Way Bill in the company GST details (F11); then it can be generated while saving the invoice. For debit/credit notes, journals or POS vouchers use Exchange (Alt+Z) > Send for e-Way Bill." },
  { q: ["e way bill distance", "pincode distance e way bill", "distance not filling e way bill"],
    en: "In e-Way Bill details press Alt+L to fetch the pincode distance (Release 3.0+; Release 5.1+ fills blanks automatically). Enter whole numbers only." },
  { q: ["cancel e way bill", "how to cancel eway bill", "delete e way bill"],
    en: "Cancel an e-Way Bill within 24 hours of generation, only if the goods haven’t moved. Deleting the voucher in TallyPrime does not cancel the e-Way Bill." },
  { q: ["extend e way bill", "e way bill validity extension", "eway bill expired"],
    en: "An e-Way Bill can be extended before it expires or within 8 hours after expiry." },
  { q: ["e way bill login problem", "eway bill login failed", "e invoice login error", "reset e way bill login"],
    en: "For e-Way Bill or e-invoice login problems: type credentials manually (copy-paste can add hidden characters), check the GSTIN in F11, select Tally as GSP, then F1 > Troubleshooting > Reset e-Way Bill Login. A login lasts about 6 hours." },
  { q: ["forgot api password", "api user password reset", "gst api user forgot password"],
    en: "There’s no reset for a forgotten API user password: freeze that API user on the portal and create a new one." },
  { q: ["not getting otp", "otp not received gst", "no otp e way bill"],
    en: "No OTP? The mobile number must match the one registered on the GST portal." },
  { q: ["gstin blocked for e way bill", "e way bill blocked", "eway bill generation blocked"],
    en: "A GSTIN is blocked for e-Way Bills after 2+ consecutive GSTR-3B non-filings. Filing the pending returns unblocks it, usually from the next day." },
  { q: ["e invoice without tss", "does e way bill need tss", "online e invoice needs tss"],
    en: "Online e-invoice and e-Way Bill need an active TSS. Without TSS only offline JSON export works, and Educational mode can’t export." },

  // ---------- TallyPrime help: accounting and inventory ----------
  { q: ["reuse deleted voucher number", "use deleted invoice number", "unused voucher numbers", "voucher number gap"],
    en: "Reuse a deleted voucher number: in the voucher press Ctrl+I > Select Unused Voucher Nos." },
  { q: ["opening balance difference", "difference in opening balance", "trial balance difference", "opening balance not matching"],
    en: "An opening balance difference in the Trial Balance usually comes from manual opening entries, a data split or imports. Correct the ledger opening balances." },
  { q: ["cannot delete ledger", "unable to delete stock item", "how to delete master", "ledger not deleting"],
    en: "A ledger, item, group, unit or godown can’t be deleted while it’s used in vouchers, BOMs or other masters. Remove or change those first." },
  { q: ["change unit of measure", "alter unit after use", "unit cannot be altered", "change decimal places unit"],
    en: "A unit of measure can’t be altered after use. Decimal places can be increased any time, but reduced only if unused." },
  { q: ["negative stock in godown", "negative godown balance", "stock negative"],
    en: "A negative godown balance usually means the wrong godown or batch was selected in a voucher. Check and correct those vouchers." },
  { q: ["manual closing stock", "enter closing stock manually", "closing stock without inventory"],
    en: "For manual opening/closing stock: disable inventory integration, use a Stock-in-Hand ledger and set closing stock in that ledger." },
  { q: ["bank reconciliation", "auto bank reconciliation", "brs in tally", "reconcile bank in tally", "cheque printing tally"],
    en: "With active TSS, TallyPrime reconciles bank statements automatically and has the latest cheque formats." },
  { q: ["remote access tally", "access reports on mobile", "view tally reports anywhere", "ca audit access", "browser access reports"],
    en: "With active TSS you get remote access (including audit access for your CA) and can view key reports in a browser while your data stays with you. For full Tally from anywhere, see Cloud." },
  { q: ["data sync between branches", "head office branch sync", "synchronise data tally", "online data sync"],
    en: "With active TSS, TallyPrime synchronises head office and branch data on demand, with control over the direction. For many users on one data set, see TallyPrime Server." },
];

// ---------- Matching ----------
const STOP = new Set("a an the is are am was were be to of in on for and or with my me i you your we our it this that do does can could how what which who whom where when why will would should please tell about kya hai hain ka ki ke ko se me mein mujhe batao bataiye kaise kar karna karo kare chahiye ahe aahe ka kay kasa kase mala sang sanga tha".split(" "));
// Words that mean the same thing
const SAME = { cost: "price", rate: "price", rates: "price", charges: "price", charge: "price", fees: "price", fee: "price", pricing: "price", prices: "price", kitna: "price", kitne: "price", कीमत: "price", किंमत: "price", दाम: "price", license: "licence", licenses: "licence", licences: "licence", lisence: "licence", prime: "tallyprime", erp: "erp9", "e-invoice": "einvoice", "e-way": "eway", ewaybill: "eway", way: "eway", watsapp: "whatsapp", whatsap: "whatsapp", customization: "customisation", customize: "customisation", customise: "customisation", recovery: "recover", recovered: "recover", corrupted: "corrupt", backups: "backup", users: "user", plans: "plan", invoices: "invoice", reports: "report" };

const norm = (s) => s.toLowerCase().replace(/e[\s-]?invoice/g, "einvoice").replace(/e[\s-]?way/g, "eway").replace(/2\s*fa\b/g, "2fa").replace(/tally\s*prime/g, "tallyprime").replace(/tally\s*drive/g, "tallydrive").replace(/[^\p{L}\p{N}\s.]/gu, " ").replace(/\.(?!net)/g, " ");
const tokens = (s) => [...new Set(norm(s).split(/\s+/).filter(Boolean).map((w) => SAME[w] || w).filter((w) => !STOP.has(w) && w !== "tally"))];

// How rare each word is across all examples: rare words ("whatsapp", "mav") count more than common ones ("price")
const examples = bank.flatMap((item, i) => item.q.map((q) => ({ i, t: tokens(q) }))).filter((e) => e.t.length);
const df = new Map();
for (const e of examples) for (const w of e.t) df.set(w, (df.get(w) || 0) + 1);
const weight = (w) => Math.log(1 + examples.length / (df.get(w) || 0.5));

/** Number of example questions in the bank (shown in the PR / docs). */
export const exampleCount = bank.reduce((n, b) => n + b.q.length, 0);

/** Best topic for a question: { item, score } where score is 0..1. */
export function matchBank(question) {
  const qt = tokens(question);
  if (!qt.length) return { item: null, score: 0 };
  const qw = qt.reduce((s, w) => s + weight(w), 0);
  let best = { item: null, score: 0 };
  for (const e of examples) {
    let shared = 0;
    for (const w of e.t) if (qt.includes(w)) shared += weight(w);
    if (!shared) continue;
    const ew = e.t.reduce((s, w) => s + weight(w), 0);
    const score = (2 * shared) / (qw + ew); // weighted overlap: 1 = same words
    if (score > best.score) best = { item: bank[e.i], score };
  }
  return best;
}
