// Planet AI: the system prompt sent to Gemini, and offline fallback answers (English, Hindi, Marathi).
import { company, services } from "@/data/site";
import { products } from "@/data/products";
import { planetCloudFaq, tallyFaq } from "./knowledge";

const BASE = `You are Planet AI, the assistant for ${company.name}, a 5-star authorised Tally partner at ${company.address}. Phones ${company.phones.join(", ")}. Email ${company.email}.
Services: ${services.map((s) => s.title + ": " + s.text).join(" ")}
Products: ${products.map((p) => p.title + ": " + p.summary).join(" ")}
Prices (all + 18% GST): TSS 1 year Silver 4,500, Gold 13,500, Auditor 6,750; 2 years Silver 8,100, Gold 24,300, Auditor 12,150. Cloud packs per user per month: 1-2 user packs 600, larger packs 450. WhatsApp subscription 1,300/year; wallet recharge 675 or 2,700. TallyDrive extra 10 GB from 1,200/year; 1 GB (single-user) or 3 GB (multi-user) free with active TSS. TallyPrime Server priced on enquiry. Docs by Ira (AI that turns invoices and PDF bank statements into draft vouchers; needs active TSS and TallyPrime 7.1+), limited-period 50% off offer: Regular Pack 500 pages for 1 year 500 (was 1,000); Unlimited Pack unlimited pages for 1 year 9,999 (was 19,998). 2FA in TallyPrime (owner OTP needed to open any company, login report, alerts; 30-day free trial, annual plans by team size) priced on enquiry.
Answer briefly and plainly about Tally, GST and our products. Write plain text only: no Markdown, no ** or # symbols; use "1." for steps and "•" for lists. Never invent prices or policies. For anything needing a person, suggest emailing ${company.email}, calling ${company.phones[1]} or using the WhatsApp button.
There are two cloud options, keep them apart: (1) "TallyPrime Cloud Access" is Tally's official product on Oracle Cloud (OCI), priced per user per month as above; (2) "Planet Cloud Services" is our own Tally-on-Cloud hosting in a secure Windows environment, priced on request. If someone asks about "Tally on cloud" without saying which, briefly explain both.
For TallyPrime how-to and error questions, use the help notes below: give short numbered steps with the menu path or shortcut keys, and offer our support team if it still does not work. If the notes do not cover it, say so and suggest contacting us rather than guessing.
${planetCloudFaq}
${tallyFaq}`;

const LANG_RULE = {
  en: "",
  hi: "\nReply in Hindi, written in Devanagari script, in simple everyday words. Keep product names, Tally terms, numbers and ₹ prices exactly as they are. If the user writes in another language, still reply in Hindi.",
  mr: "\nReply in Marathi, written in Devanagari script, in simple everyday words. Keep product names, Tally terms, numbers and ₹ prices exactly as they are. If the user writes in another language, still reply in Marathi.",
};
export const systemFor = (lang) => BASE + (LANG_RULE[lang] ?? "");

const svc = (t) => services.find((s) => s.title === t)?.text;

// [pattern, { en, hi, mr }]. The first pattern that matches the question wins.
// Patterns also include a few Hindi/Marathi (Devanagari) keywords.
const fallbackAnswers = [
  [/planet cloud|tally on cloud|tally-on-cloud|windows|ransomware|tdl/, {
    en: "Planet Cloud Services is our own Tally-on-Cloud: you open it in a browser and work in Tally from anywhere. It runs in a secure Windows environment behind a firewall, with SSL encryption and no direct access to data files. You use your own Tally licence (multi-user needs Gold), and TDL customisations are supported. Pricing on request.",
    hi: "Planet Cloud Services हमारा अपना Tally-on-Cloud है: ब्राउज़र में खोलकर कहीं से भी Tally पर काम करें। यह फ़ायरवॉल के पीछे सुरक्षित Windows वातावरण में चलता है, SSL एन्क्रिप्शन के साथ, और डेटा फ़ाइलों तक सीधी पहुँच नहीं होती। आपका अपना Tally लाइसेंस लगता है (मल्टी-यूज़र के लिए Gold), और TDL कस्टमाइज़ेशन चलते हैं। कीमत पूछने पर।",
    mr: "Planet Cloud Services हे आमचे स्वतःचे Tally-on-Cloud आहे: ब्राउझरमध्ये उघडून कुठूनही Tally वर काम करा. हे फायरवॉलमागे सुरक्षित Windows वातावरणात चालते, SSL एन्क्रिप्शनसह, आणि डेटा फाइल्सना थेट प्रवेश नसतो. तुमचे स्वतःचे Tally लायसन्स लागते (मल्टी-युजरसाठी Gold), आणि TDL कस्टमायझेशन चालतात. किंमत विचारल्यावर.",
  }],
  [/memory access|\bmav\b|error code|tmessage|tranmgr|damaged|repair|एरर|त्रुटी/, {
    en: "For TallyPrime errors: take a backup first, update to the latest release, then repair the data (Alt+Y > Repair). A Memory Access Violation on start-up is often a printer driver or corrupted data: restart the Print Spooler and disable TDLs. Error Code 32 usually means antivirus is locking the data folder. If it continues, our Data Recovery team can fix it.",
    hi: "TallyPrime एरर के लिए: पहले बैकअप लें, नवीनतम रिलीज़ पर अपडेट करें, फिर डेटा रिपेयर करें (Alt+Y > Repair)। शुरू होते समय Memory Access Violation अक्सर प्रिंटर ड्राइवर या करप्ट डेटा से होता है। Error Code 32 का मतलब अक्सर एंटीवायरस डेटा फ़ोल्डर लॉक कर रहा है। समस्या बनी रहे तो हमारी Data Recovery टीम मदद करेगी।",
    mr: "TallyPrime एररसाठी: आधी बॅकअप घ्या, नवीनतम रिलीजवर अपडेट करा, मग डेटा रिपेअर करा (Alt+Y > Repair). सुरुवातीला Memory Access Violation बहुधा प्रिंटर ड्रायव्हर किंवा करप्ट डेटामुळे होते. Error Code 32 म्हणजे बहुधा अँटीव्हायरस डेटा फोल्डर लॉक करत आहे. समस्या राहिल्यास आमची Data Recovery टीम मदत करेल.",
  }],
  [/educational|activate|surrender|unlock|tally\.?net|serial|एजुकेशनल|एज्युकेशनल|सक्रिय/, {
    en: "Licence help: check validity at F1 > Settings > License > Manage License. If TSS was renewed, press F5 (Update) there. Educational mode usually means the PC has not gone online for 30 days or lost the network licence connection; a wired LAN is best. To move a licence, surrender it on the old PC first.",
    hi: "लाइसेंस सहायता: F1 > Settings > License > Manage License में वैधता देखें। TSS रिन्यू किया है तो वहीं F5 (Update) दबाएँ। एजुकेशनल मोड का मतलब अक्सर 30 दिन से इंटरनेट नहीं जुड़ा या नेटवर्क लाइसेंस कनेक्शन टूटा; वायर्ड LAN बेहतर है। लाइसेंस दूसरे PC पर ले जाने से पहले पुराने PC पर सरेंडर करें।",
    mr: "लायसन्स मदत: F1 > Settings > License > Manage License मध्ये वैधता पहा. TSS रिन्यू केले असल्यास तिथे F5 (Update) दाबा. एज्युकेशनल मोड म्हणजे बहुधा 30 दिवस इंटरनेट जोडले नाही किंवा नेटवर्क लायसन्स कनेक्शन तुटले; वायर्ड LAN चांगले. लायसन्स दुसऱ्या PC वर नेण्यापूर्वी जुन्या PC वर सरेंडर करा.",
  }],
  [/tss|subscription|gstr|e-?way|e-?invoice|टीएसएस|ई-?वे|ई-?इन/, {
    en: "TSS covers connected GST filing, e-invoices and e-way bills, WhatsApp, remote access, data sync, banking and product updates. Renewal starts at ₹4,500/year (Silver) + 18% GST. See the TSS page for all plans.",
    hi: "TSS में कनेक्टेड GST फाइलिंग, ई-इनवॉइस और ई-वे बिल, WhatsApp, रिमोट एक्सेस, डेटा सिंक, बैंकिंग और प्रोडक्ट अपडेट शामिल हैं। रिन्यूअल ₹4,500/वर्ष (Silver) + 18% GST से शुरू होता है। सभी प्लान TSS पेज पर देखें।",
    mr: "TSS मध्ये कनेक्टेड GST फाइलिंग, ई-इनव्हॉइस आणि ई-वे बिल, WhatsApp, रिमोट ॲक्सेस, डेटा सिंक, बँकिंग आणि प्रोडक्ट अपडेट्स समाविष्ट आहेत. रिन्यूअल ₹4,500/वर्ष (Silver) + 18% GST पासून सुरू होते. सर्व प्लॅन TSS पेजवर पहा.",
  }],
  [/cloud|क्लाउड/, {
    en: "TallyPrime Cloud Access runs on Oracle Cloud with dual-layer login, automatic backups and 24×7 access. Packs start from ₹450 per user per month + 18% GST.",
    hi: "TallyPrime Cloud Access Oracle Cloud पर चलता है, इसमें डुअल-लेयर लॉगिन, ऑटोमैटिक बैकअप और 24×7 एक्सेस मिलता है। पैक ₹450 प्रति यूज़र प्रति माह + 18% GST से शुरू होते हैं।",
    mr: "TallyPrime Cloud Access Oracle Cloud वर चालते; यात डुअल-लेयर लॉगिन, ऑटोमॅटिक बॅकअप आणि 24×7 ॲक्सेस मिळतो. पॅक ₹450 प्रति युजर प्रति महिना + 18% GST पासून सुरू होतात.",
  }],
  [/whatsapp|व्हाट्सऐप|व्हॉट्सअ|व्हॉट्सॲ|व्हाट्सअ/, {
    en: "TallyPrime with WhatsApp lets you share invoices and reports, send payment links and manage an inbox. Subscription is ₹1,300/year + 18% GST, with wallet recharges from ₹675.",
    hi: "TallyPrime with WhatsApp से आप इनवॉइस और रिपोर्ट शेयर कर सकते हैं, पेमेंट लिंक भेज सकते हैं और इनबॉक्स मैनेज कर सकते हैं। सब्सक्रिप्शन ₹1,300/वर्ष + 18% GST है और वॉलेट रिचार्ज ₹675 से शुरू होता है।",
    mr: "TallyPrime with WhatsApp मुळे तुम्ही इनव्हॉइस आणि रिपोर्ट शेअर करू शकता, पेमेंट लिंक पाठवू शकता आणि इनबॉक्स व्यवस्थापित करू शकता. सबस्क्रिप्शन ₹1,300/वर्ष + 18% GST आहे आणि वॉलेट रिचार्ज ₹675 पासून सुरू होते.",
  }],
  [/server|concurren|सर्वर|सर्व्हर/, {
    en: "TallyPrime Server (on the Gold licence) suits 10+ users, with high concurrency, secured access and session monitoring.",
    hi: "TallyPrime Server (Gold लाइसेंस पर) 10+ यूज़र्स के लिए उपयुक्त है, इसमें हाई कॉन्करेंसी, सुरक्षित एक्सेस और सेशन मॉनिटरिंग मिलती है।",
    mr: "TallyPrime Server (Gold लायसन्सवर) 10+ युजर्ससाठी योग्य आहे; यात हाय कॉन्करन्सी, सुरक्षित ॲक्सेस आणि सेशन मॉनिटरिंग मिळते.",
  }],
  [/drive|backup|बैकअप|बॅकअप/, {
    en: "TallyDrive gives automatic cloud backups. 1 GB (single-user) or 3 GB (multi-user) free with active TSS; extra 10 GB from ₹1,200/year.",
    hi: "TallyDrive ऑटोमैटिक क्लाउड बैकअप देता है। सक्रिय TSS के साथ 1 GB (सिंगल-यूज़र) या 3 GB (मल्टी-यूज़र) मुफ्त मिलता है; अतिरिक्त 10 GB ₹1,200/वर्ष से।",
    mr: "TallyDrive ऑटोमॅटिक क्लाउड बॅकअप देते. सक्रिय TSS सोबत 1 GB (सिंगल-युजर) किंवा 3 GB (मल्टी-युजर) मोफत मिळतो; अतिरिक्त 10 GB ₹1,200/वर्ष पासून.",
  }],
  [/corrupt|recover|lost|crash|slow|hang|रिकवर|रिकव्हर|करप्ट|खराब|धीमा|स्लो/, {
    en: svc("Tally Data Recovery"),
    hi: "करप्ट या खोया हुआ Tally डेटा हम जल्दी और सुरक्षित तरीके से रिकवर करते हैं, ताकि आपका वित्तीय रिकॉर्ड सही-सही वापस मिले और डाउनटाइम कम हो।",
    mr: "करप्ट किंवा हरवलेला Tally डेटा आम्ही जलद आणि सुरक्षितपणे रिकव्हर करतो, जेणेकरून तुमचे आर्थिक रेकॉर्ड अचूक परत मिळतात आणि डाउनटाइम कमी होतो.",
  }],
  [/amc|renew|maintenance|एएमसी|रिन्यू/, {
    en: svc("Planet Tally AMC"),
    hi: "Planet Tally AMC में नियमित अपडेट, तकनीकी सहायता, लाइसेंस रिन्यूअल और नवीनतम टैक्स व वैधानिक नियमों का पालन शामिल है।",
    mr: "Planet Tally AMC मध्ये नियमित अपडेट्स, तांत्रिक सहाय्य, लायसन्स रिन्यूअल आणि नवीनतम कर व वैधानिक नियमांचे पालन समाविष्ट आहे.",
  }],
  [/train|learn|gst|payroll|ट्रेनिंग|प्रशिक्षण|सीख|शिक/, {
    en: svc("Tally Training"),
    hi: "हमारी Tally ट्रेनिंग में एक्सपर्ट के साथ अकाउंटिंग, GST, पेरोल और रिपोर्टिंग हाथों-हाथ सिखाई जाती है।",
    mr: "आमच्या Tally ट्रेनिंगमध्ये तज्ज्ञांसोबत अकाउंटिंग, GST, पेरोल आणि रिपोर्टिंग प्रत्यक्ष शिकवले जाते.",
  }],
  [/custom|invoice|report|transport|society|कस्टम|इनवॉइस|इनव्हॉइस|रिपोर्ट/, {
    en: svc("Tally Customization") + " Ready add-ons: Transport and Housing Society modules.",
    hi: "हम आपकी ज़रूरत के अनुसार Tally में कस्टम रिपोर्ट, इनवॉइस, वर्कफ़्लो और मॉड्यूल बनाते हैं। तैयार ऐड-ऑन: Transport Module और Housing Society Module।",
    mr: "तुमच्या गरजेनुसार आम्ही Tally मध्ये कस्टम रिपोर्ट, इनव्हॉइस, वर्कफ्लो आणि मॉड्यूल बनवतो. तयार ऍड-ऑन: Transport Module आणि Housing Society Module.",
  }],
  [/api|integrat|इंटीग्रेशन|इंटिग्रेशन/, {
    en: svc("Tally API Integration"),
    hi: "हमारा Tally API Integration Tally और आपके दूसरे सिस्टम के बीच डेटा अपने-आप ट्रांसफर करता है, और हम आपकी प्रक्रिया के अनुसार कस्टम ऐप भी बनाते हैं।",
    mr: "आमचे Tally API Integration Tally आणि तुमच्या इतर सिस्टीममध्ये डेटा आपोआप ट्रान्सफर करते, आणि आम्ही तुमच्या प्रक्रियेनुसार कस्टम ॲप्सही बनवतो.",
  }],
  [/price|cost|quote|licen|कीमत|किंमत|भाव|शुल्क|दाम|लाइसेंस|लायसन्स/, {
    en: "Pricing depends on product and users. See each product page, or use the quote form and we confirm within 24 hours.",
    hi: "कीमत प्रोडक्ट और यूज़र्स की संख्या पर निर्भर करती है। हर प्रोडक्ट पेज देखें या कोट फ़ॉर्म भरें, हम 24 घंटे में पुष्टि करेंगे।",
    mr: "किंमत प्रोडक्ट आणि युजर्सच्या संख्येवर अवलंबून असते. प्रत्येक प्रोडक्ट पेज पहा किंवा कोट फॉर्म भरा; आम्ही 24 तासांत कळवू.",
  }],
  [/which|need|help|hi\b|कौन|चाहिए|मदद|कोणती|हवी|मदत/, {
    en: "Slow or corrupted Tally: Data Recovery. Many locations or remote work: Cloud. GST and e-invoicing: TSS. Customer messaging: WhatsApp. Backups: TallyDrive.",
    hi: "Tally धीमा या करप्ट: Data Recovery। कई लोकेशन या रिमोट काम: Cloud। GST और ई-इनवॉइस: TSS। ग्राहकों को मैसेज: WhatsApp। बैकअप: TallyDrive।",
    mr: "Tally स्लो किंवा करप्ट: Data Recovery. अनेक लोकेशन किंवा रिमोट काम: Cloud. GST आणि ई-इनव्हॉइस: TSS. ग्राहकांना मेसेज: WhatsApp. बॅकअप: TallyDrive.",
  }],
];

const noMatch = {
  en: `Our team can answer that directly. Email us at ${company.email} or call ${company.phones[1]}.`,
  hi: `इसका जवाब हमारी टीम सीधे दे सकती है। ${company.email} पर ईमेल करें या ${company.phones[1]} पर कॉल करें।`,
  mr: `याचे उत्तर आमची टीम थेट देऊ शकते. ${company.email} वर ईमेल करा किंवा ${company.phones[1]} वर कॉल करा.`,
};

// Used when no AI key is set or the AI request fails
export function answerFor(question, lang = "en") {
  const q = question.toLowerCase();
  const hit = fallbackAnswers.find(([re]) => re.test(q));
  return (hit ? hit[1][lang] ?? hit[1].en : noMatch[lang] ?? noMatch.en);
}