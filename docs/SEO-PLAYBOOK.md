# SEO playbook: Planet Accounting Solutions

Written 28 December 2026. This is the part of the work that happens outside the code, plus a reference for what was built.

**Contents**

1. [Do these first](#1-do-these-first)
2. [Tracking IDs and verification codes](#2-tracking-ids-and-verification-codes)
3. [Google Search Console and Bing](#3-google-search-console-and-bing)
4. [Which page targets which search](#4-which-page-targets-which-search)
5. [Google Business Profile](#5-google-business-profile)
6. [Reviews](#6-reviews)
7. [Competitors](#7-competitors)
8. [AI search](#8-ai-search)
9. [30, 60 and 90-day plan](#9-30-60-and-90-day-plan)
10. [Article calendar](#10-article-calendar)
11. [Links and directory listings](#11-links-and-directory-listings)
12. [Tracking results](#12-tracking-results)
13. [Checks before and after each release](#13-checks-before-and-after-each-release)
14. [How to edit the site](#14-how-to-edit-the-site)

No one can guarantee a Google position. New pages usually take weeks to be indexed and months to settle. "Near me" searches are decided mostly by the Business Profile, its reviews and the searcher's distance from Airoli, not by the website alone.

---

## 1. Do these first

In this order. The first five matter more than any further page.

1. **Deploy** this version and open `https://planetsol.co.in/sitemap.xml`. It should list 43 pages.
2. **Test an old address**: open `https://planetsol.co.in/Products.html`. It must land on `/products`. Google still lists the old `.html` pages, and on 28 December 2026 they returned "not found".
3. **Check the www redirect straight after deploying.** Until this version, `www.planetsol.co.in` and `planetsol.co.in` both showed the full site, so Google saw two copies. The code now sends www to the address without www. Open both. If either shows "too many redirects", your hosting panel is redirecting the opposite way: remove that rule there, or remove the www rule in `next.config.mjs`.
4. **Set up Search Console** and submit the sitemap (section 3).
5. **Complete the Google Business Profile** (section 5).
6. **Policy pages.** `/terms`, `/refund` and `/privacy` now show the company's own text, kept in `data/legal.js`. Change `LEGAL_DATE` there when you edit them. The privacy policy should mention analytics if you turn it on. Analytics tools load only after a visitor clicks "Accept All" in the cookie banner (`lib/consent.js`), so expect visitor counts to be lower than the real number.
7. **Confirm the facts** listed below.

### Facts to confirm

These came from the existing website or public listings. Correct them in the file shown if they are wrong.

| Statement | Where it is used | File |
|---|---|---|
| 5 Star certified Tally partner | Whole site | `data/site.js` |
| On-site visits in Navi Mumbai, Mumbai and Thane | Location and service pages | `data/locations.js`, `data/services.js` |
| Travel elsewhere in Maharashtra "by arrangement" | Maharashtra page | `data/locations.js` |
| Remote service for all of India and overseas offices of Indian firms | India page | `data/locations.js` |
| 3,600+ clients, 540+ projects, 270+ annual contracts, 15+ years | Home, About, AMC | `data/site.js` |
| How each service is delivered (testing on a copy, written scope, side-by-side go-live) | Service pages | `data/services.js` |
| Docs by Ira "limited-period offer" is still running | Docs by Ira | `data/products.js` |

One mismatch to settle: a TradeIndia listing gives 2011 as the founding year, and an IndiaMART listing shows a Jogeshwari East address. Make every listing say the same thing.

---

## 2. Tracking IDs and verification codes

Enter these in your **host's Environment Variables**, not in the code. On Vercel: Project > Settings > Environment Variables, for Production. **Then redeploy**, because they are read during the build. `.env.example` lists all of them.

| Name | Where to get it | Looks like |
|---|---|---|
| `GOOGLE_SITE_VERIFICATION` | Search Console > Settings > Ownership verification > HTML tag. Only the text inside `content="…"` | long code |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools > Add site > HTML Meta Tag. Only the `content` text | long code |
| `NEXT_PUBLIC_GA4_ID` | Analytics > Admin > Data streams > your site | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_GTM_ID` | Tag Manager, top of the page | `GTM-XXXXXXX` |
| `NEXT_PUBLIC_CLARITY_ID` | Clarity > Settings > Overview | short code |

Use **either** GA4 or Tag Manager. If the Tag Manager ID is set, GA4 is not loaded by the site and must be added inside Tag Manager. For most small businesses, GA4 alone is enough. If you add other tools through Tag Manager, their web addresses must also be allowed in the security policy in `next.config.mjs`.

### Events recorded

| Event | When |
|---|---|
| `phone_click` | A phone number is tapped |
| `whatsapp_click` | Any WhatsApp link is tapped |
| `email_click`, `directions_click` | Email address or map link is tapped |
| `enquiry_start` | A quote, demo or price button is pressed |
| `generate_lead` | The visitor picks Gmail, Outlook, mail app or copy |

In GA4, open Admin > Events and mark `generate_lead`, `phone_click` and `whatsapp_click` as key events. Names, numbers and messages are never sent.

`generate_lead` means a visitor opened a ready-made email. It cannot prove that they pressed Send. If you want every enquiry captured, the form needs to send from the server, which requires an email or CRM account. That is worth doing next.

---

## 3. Google Search Console and Bing

**Google**

1. Open [search.google.com/search-console](https://search.google.com/search-console) and choose **Domain**, then enter `planetsol.co.in`. This covers www and non-www together. Google gives you a TXT record to add where your domain's DNS is managed.
2. If you cannot edit DNS, choose **URL prefix**, enter `https://planetsol.co.in`, pick **HTML tag**, and use the variable in section 2.
3. Open **Sitemaps**, type `sitemap.xml`, press Submit.
4. Use **URL inspection > Request indexing** for these ten, in order: `/`, `/tally-partner-navi-mumbai`, `/tally-partner-mumbai`, `/tally-customization`, `/tally-support`, `/tally-amc`, `/tally-integration`, `/tallyprime-licence`, `/services`, `/blog/how-to-choose-tally-partner-india`. There is a daily limit, so spread them over two days.
5. After two weeks, read **Pages**. "Redirect" for old `.html` addresses is correct. "Crawled, currently not indexed" on a service page means it needs more useful content or more links to it.

**Bing** (also a source for Microsoft Copilot): open [bing.com/webmasters](https://www.bing.com/webmasters), choose **Import from Google Search Console**, then check that the sitemap came across.

Sitemap: `https://planetsol.co.in/sitemap.xml`

---

## 4. Which page targets which search

One page per search intent. If two pages chase the same phrase they compete with each other, so extend the listed page before adding a new one. No search volumes are given, because none could be verified. Search Console will show your real numbers.

### Main pages

| Page | Main phrase | Also covers |
|---|---|---|
| `/` | Tally partner in Mumbai and Navi Mumbai | Tally Solutions partner, Tally partner near me |
| `/services` | Tally services | Tally software consultant, Tally accounting solutions |
| `/products` | TallyPrime products and prices | TallyPrime add-ons |
| `/about`, `/contact` | Company name | Address, phone, Tally partner Airoli |

### Services

| Page | Main phrase | Also covers |
|---|---|---|
| `/tally-customization` | Tally customization services | Tally invoice customization, custom Tally reports |
| `/tally-tdl-development` | Tally TDL developer | TDL file, TCP file, Tally add-on development |
| `/tally-integration` | Tally integration services | Tally API integration, Tally CRM or e-commerce integration |
| `/tally-automation` | Tally automation | Tally business automation, automatic invoice entry |
| `/tally-support` | Tally support services | Tally support near me, Tally error help |
| `/tally-amc` | Tally AMC services | Tally annual maintenance contract |
| `/tally-implementation` | Tally implementation partner | Tally software installation, TallyPrime setup |
| `/tally-data-migration` | Tally data migration | Tally.ERP 9 to TallyPrime service, Excel to Tally |
| `/tally-data-recovery` | Tally data recovery | Tally data repair, corrupted Tally data |
| `/tally-on-cloud` | Tally on cloud | Tally cloud services, Tally hosting |
| `/tally-training` | Tally training for companies | Corporate Tally training |
| `/tallyprime-licence` | Buy TallyPrime licence | Tally software dealer, Silver vs Gold |
| `/custom-app-development` | App development with Tally | Tally mobile app |

### Products

| Page | Main phrase |
|---|---|
| `/tss` | Tally TSS renewal, Tally licence renewal |
| `/cloud` | TallyPrime Cloud Access price |
| `/whatsapp` | TallyPrime with WhatsApp |
| `/server` | TallyPrime Server |
| `/tallydrive` | TallyDrive, Tally cloud backup |
| `/docs-by-ira` | Docs by Ira, AI invoice entry in Tally |
| `/tally-2fa` | Tally OTP login, two-factor authentication |
| `/transport`, `/society` | Transport / housing society module for Tally |

### Locations

| Page | Main phrase | Areas inside the page |
|---|---|---|
| `/tally-partner-navi-mumbai` | Tally partner in Navi Mumbai | Airoli, Rabale, Ghansoli, Vashi, Nerul, Belapur, Kharghar, Taloja, Panvel and others |
| `/tally-partner-mumbai` | Tally partner in Mumbai | South Mumbai, Lower Parel, BKC, Andheri, Goregaon, Borivali, Powai, Mulund, Chembur and others |
| `/tally-partner-thane` | Tally partner in Thane | Bhiwandi, Kalyan, Dombivli |
| `/tally-partner-maharashtra` | Tally partner in Maharashtra | Pune, Nashik, Nagpur, Sambhajinagar, Kolhapur, Solapur, Vasai-Virar, Palghar |
| `/tally-partner-india` | Tally partner in India | Remote and multi-branch work |

**Why there is no page for every suburb.** Google's spam policy names near-identical city pages as "doorway pages", and they can harm the whole site. Add a page for a place only when you have something real to say: a client story, photos, a local problem you solved. Pune is the best next candidate if you have work there.

**Why the site does not call itself "best Tally partner".** It cannot be proved, and visitors discount it. The buying guide targets that search honestly.

---

## 5. Google Business Profile

This is the strongest lever for "Tally partner near me", "Tally dealer near me" and the map results.

- [ ] Claim or create the profile at [business.google.com](https://business.google.com). Search first, so that you do not create a duplicate.
- [ ] Name: **Planet Accounting Solutions** exactly. Adding "Best Tally Partner Mumbai" to the name breaks Google's rules and can get the profile suspended.
- [ ] Primary category: **Software company**. Look at what the firms in the top three map results use, and consider "Computer support and services", "Accounting software company" or "Computer consultant", if offered.
- [ ] Address: R-181, Sector 4, Airoli, Navi Mumbai 400708, with the pin on your door.
- [ ] Service areas: Navi Mumbai, Mumbai, Thane, Kalyan-Dombivli, Bhiwandi.
- [ ] Phone: one main number, the same everywhere. Website: `https://planetsol.co.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
- [ ] Opening hours, including holidays.
- [ ] Services: add each one from the website with two or three sentences.
- [ ] Products: TSS, Cloud, WhatsApp, TallyDrive, with prices.
- [ ] At least ten real photos: building, entrance, team, training sessions, certificate.
- [ ] One post a week: a GST date, a new release, a new article.
- [ ] Reply to every review within two days.

Then copy three things into `data/site.js`: the profile's share link (`mapsUrl`), the pin's coordinates (`geo`) and `openingHours`. They were left empty because they could not be confirmed. The structured data picks them up automatically.

---

## 6. Reviews

- Ask within a day of finishing a job, while the client is pleased. In the profile, choose **Ask for reviews** to get a short link.
- WhatsApp message: *"Thank you for choosing Planet Accounting Solutions. If we helped, would you share a short review? It helps other businesses find us. [link]"*
- Ask every client, not only the happy ones. Never offer a discount or gift, never write reviews yourself, and never collect them on one office device.
- A detailed review ("fixed our e-invoice error in Vashi") is worth more than "good service". Do not script it, but you may ask "What did we help you with?"
- Target: 5 to 8 new reviews a month, steadily.
- For the website, ask the four existing testimonial clients whether you may add a person's name and role. One mentions Tally.Server 9, so newer ones are needed.

---

## 7. Competitors

From web searches on 28 December 2026. Their sites could not be opened from the build environment, so this rests on search results. Rankings, traffic and domain authority were **not** measured.

| Company | What appears in search |
|---|---|
| Synergy Soft Solutions (Kandivali) | Website plus a separate blog; article aimed at "best Tally partner in Mumbai" |
| Parth Infotech | Separate pages for training, customization, integration and AMC; Basic, Standard and Premium AMC tiers |
| Soft-Tech Computers | Tally service page; support since 1991; cloud, WhatsApp, AMC |
| Mark IT Solutions (Prabhadevi) | Service pages; Zoho CRM/Books to Tally sync |
| Spectra Compunet | "Trusted Tally Partner in Navi Mumbai & Mumbai"; since 2006; AMC page with inclusions |
| PrecisionTech | Mumbai page for TDL add-ons with fixed-price packages |
| Nexus Techno Solutions | Mumbai location page |
| SGM Tally | Licences, AMC, TDL, integrations, cloud |
| Seerweb (Vashi), CBD IT Solutions (Belapur), Sarvadnya Infotech | Nearest Navi Mumbai rivals; Tally directory or IndiaMART listings |

IndiaMART, SoftwareSuggest and Tally's own directory also take first-page places, so your listings there matter.

**Where you can win**

1. **Navi Mumbai.** Few rivals have an office there, and you do. Win this first.
2. **Published prices.** TSS, cloud and WhatsApp prices are on your site. Most listings say "ask for price".
3. **Finished answers.** AMC against TSS, cloud options compared, and buying advice that includes when *not* to choose you.
4. **Specialist products.** 2FA, Transport, Housing Society and Docs by Ira have fewer competitors than "Tally partner".
5. **AMC tiers.** At least one rival shows tiers. Publishing yours, with inclusions, would strengthen `/tally-amc`.

**Repeat every quarter:** search ten phrases from section 4 in a private window with location set to Navi Mumbai. Note who appears in the map and in the results, open the top three, and list what they answer that you do not.

---

## 8. AI search

According to published summaries of Google's guide to AI features, AI Overviews and AI Mode draw on the normal Google index. A page must be indexed and allowed to show a snippet. No special markup or AI file is needed, and Google says it does not use `llms.txt`. Good SEO is the route in.

**Done on the site**

- Each page opens with a direct answer in two to four sentences.
- Comparison tables, numbered steps and FAQs are plain HTML, readable without JavaScript.
- Name, address, phone and services are identical across pages, and connected in the structured data to your social profiles and your Tally directory listing.
- `robots.txt` allows the crawlers for ChatGPT, Claude, Perplexity, Gemini and Apple.
- `/llms.txt` exists as an optional extra.

**What moves AI answers now is outside your site:** the Tally directory, SoftwareSuggest, IndiaMART, Google reviews and independent articles that mention you. Assistants repeat what several sources agree on.

**Check monthly.** Ask ChatGPT, Gemini, Perplexity, Copilot and Google AI Mode the same five questions and record whether you are mentioned and which sites are cited:

1. Which are good Tally partners in Navi Mumbai?
2. Who does Tally customization in Mumbai?
3. What is the difference between Tally AMC and TSS?
4. How much does TallyPrime cost in India?
5. Tell me about Planet Accounting Solutions.

The sites cited in question 1 are your listing targets.

If your host or Cloudflare has a "block AI bots" setting, make sure it is off.

**FAQ markup:** Google has restricted FAQ rich results for years, and one source reports they were withdrawn entirely in 2026. Do not expect FAQ drop-downs in results. The questions still help readers.

---

## 9. 30, 60 and 90-day plan

### Days 1 to 30: be found correctly

- [ ] Everything in section 1
- [ ] GA4 or Tag Manager, and Clarity, switched on; key events marked
- [ ] Business Profile complete, 10 photos, first 5 reviews
- [ ] Fix name, address and phone on Tally directory, IndiaMART, TradeIndia, SoftwareSuggest, Facebook, Instagram, LinkedIn
- [ ] Create a LinkedIn **company page**. The current link is a personal-style profile
- [ ] Publish articles 1 to 4 from section 10
- [ ] Record starting positions for the 20 phrases in section 12

### Days 31 to 60: prove it

- [ ] Two client stories with real numbers and written permission: one customization, one AMC or migration
- [ ] Publish articles 5 to 8
- [ ] AMC tiers with inclusions and starting prices on `/tally-amc`
- [ ] Real photos of your team and office on `/about`
- [ ] Six new directory or association listings (section 11)
- [ ] 10 or more further reviews
- [ ] In Search Console, find pages with many impressions and few clicks, and rewrite their titles

### Days 61 to 90: widen

- [ ] Publish articles 9 to 12
- [ ] Improve pages at positions 5 to 20: add the missing answer, a screenshot, a link from a related page
- [ ] One free online session, such as "GST checks before year-end in TallyPrime", with a CA association or trade body
- [ ] Two guest articles
- [ ] Add a Pune page only if you have a Pune client to describe
- [ ] Review: which pages brought calls and WhatsApp chats? Do more of that

**International visibility** comes after this. The honest route is one page on Tally for UAE or GCC businesses with VAT setup, written once you have such clients.

---

## 10. Article calendar

Seven articles are live: choosing a partner, prices, implementation, Tally.ERP 9 migration, AMC against TSS, integration, and auto spare parts.

One a week. Someone who does the work should add a real example or a screenshot to each. That is what separates it from the many generic articles.

| Week | Article | Main search | Links to |
|---|---|---|---|
| 1 | Tally customization for manufacturers: 8 useful examples | Tally customization for manufacturing | `/tally-customization` |
| 2 | How to back up TallyPrime properly, and test the restore | Tally backup | `/tallydrive`, `/tally-data-recovery` |
| 3 | Tally for distributors: schemes, credit limits, area reports | Tally for distributors | `/tally-customization`, `/whatsapp` |
| 4 | Silver or Gold: which TallyPrime licence do you need? | TallyPrime Silver vs Gold | `/tallyprime-licence` |
| 5 | Why Tally becomes slow, and what fixes it | Tally running slow | `/tally-support`, `/server` |
| 6 | E-invoice errors in TallyPrime and how to clear them | Tally e-invoice error | `/tally-support`, `/tss` |
| 7 | Tally for retail shops: counter billing setup | Tally for retail shop | `/tallyprime-licence` |
| 8 | Connecting an online store to Tally: handling returns and fees | Tally e-commerce integration | `/tally-integration` |
| 9 | Year-end closing checklist in TallyPrime (**publish by mid-March**) | Tally year-end closing | `/tally-training`, `/tally-amc` |
| 10 | Tally for transport businesses: trips, hired vehicles, GST | Tally for transport | `/transport` |
| 11 | Tally on cloud against data sync for branches | Tally multi-branch | `/tally-on-cloud` |
| 12 | Housing society accounts in Tally: a treasurer's guide | Housing society accounting Tally | `/society` |

"How to choose a Tally partner in Mumbai" was in the brief. It is covered by the Mumbai page plus the India guide. A third page would compete with both.

**Before publishing any article:** Does the first paragraph answer the title? Is there something in it that only you would know? Did someone try each menu step in the current TallyPrime release? Are prices dated? Does it link to a service page, and does another page link to it?

---

## 11. Links and directory listings

Quality over number. A mention on a trade body's site beats a hundred directories.

**Now, free, and yours to control**

- Tally Solutions partner directory: check the text and make sure it links to `https://planetsol.co.in`
- Google Business Profile, Bing Places, Apple Business Connect
- IndiaMART, TradeIndia, Justdial, Sulekha: one listing each, same details
- SoftwareSuggest: complete the profile and invite reviews. It appears for "best Tally partner in Mumbai"
- LinkedIn company page, Facebook, Instagram, YouTube

**Next, by joining or helping**

- TTC industrial area and Taloja manufacturers' associations, Thane-Belapur Industries Association
- Local chamber of commerce and trade associations your clients belong to
- CA study circles in Navi Mumbai and Thane: offer a free TallyPrime session and ask for a link on the event page
- Commerce colleges: a guest lecture on TallyPrime

**Then, by earning**

- Client stories published on the client's own site, with a link
- Software companies you integrate with: ask to be listed as an implementation partner
- Guest articles for accounting and small-business publications, on something you know well, such as cleaning item masters or preventing ransomware
- A free download worth linking to, such as an Excel template that imports cleanly into TallyPrime

**Short request to use:** *"Hello [name], we support TallyPrime for several businesses in [area/trade]. We would like to run a free 45-minute session for your members on [topic], with time for questions. Would [month] suit you?"*

**Avoid** link packages, "500 directory submissions", private blog networks, paid links without a sponsored tag, comment links and link exchanges. Google can ignore or penalise them.

---

## 12. Tracking results

Search results change with place and person, so your own phone is not a reliable test. Use Search Console for the trend and a grid tool, such as Local Falcon or BrightLocal, if you want to see map positions across the city.

**Starter list of 20 phrases**

tally partner navi mumbai · tally partner airoli · tally partner vashi · tally partner mumbai · tally partner thane · tally support navi mumbai · tally support mumbai · tally dealer navi mumbai · tally customization mumbai · tdl developer mumbai · tally amc mumbai · tally integration services · tally on cloud mumbai · tally data recovery mumbai · tss renewal price · tally renewal navi mumbai · tally transport module · tally housing society software · tally 2fa · planet accounting solutions

**Monthly sheet, 30 minutes**

| Measure | Source |
|---|---|
| Clicks and impressions, excluding your company name | Search Console > Performance |
| Average position of the 20 phrases | Search Console |
| Pages indexed out of those submitted | Search Console > Pages |
| Calls, website clicks and direction requests | Business Profile |
| `generate_lead`, `phone_click`, `whatsapp_click` by page | GA4 |
| Enquiries that became customers, and how they found you | Ask, and write it down |
| Mentions in AI answers | Section 8 questions |
| New reviews and average rating | Business Profile |

The "enquiries that became customers" row matters most. Judge by 90-day trends, not by daily movement.

---

## 13. Checks before and after each release

**Automatic.** Build and start the site, then run the checker in a second window:

```bash
npm run build && npm start
```

```bash
npm run seo:check
```

It opens every page in the sitemap and checks titles, descriptions, canonical addresses, share tags, single H1, image alt text, structured data, broken links, orphan pages and the 404 page. It also works on the live site:

```bash
npm run seo:check -- https://planetsol.co.in
```

**By hand, on the live site**

- [ ] [Rich Results Test](https://search.google.com/test/rich-results) on `/`, one service page and one article
- [ ] [Schema validator](https://validator.schema.org) on `/`
- [ ] [PageSpeed Insights](https://pagespeed.web.dev) on `/` and `/tally-customization`, mobile. Aim for LCP under 2.5 s, INP under 200 ms, CLS under 0.1
- [ ] Share a link on WhatsApp and see the preview picture
- [ ] Office map on `/contact` loads and the pin is right
- [ ] Tap Call, WhatsApp and Request a demo on a real phone
- [ ] GA4 > Realtime shows those taps
- [ ] `http://`, `https://www.` and old `.html` addresses all end at `https://planetsol.co.in/...`

---

## 14. How to edit the site

| To do this | Edit |
|---|---|
| Change phone, address, hours, social links | `data/site.js` |
| Change or add a service page | `data/services.js`, then add its slug to a group in `app/services/page.jsx` |
| Change or add a location page | `data/locations.js` |
| Change products, prices, legal text | `data/products.js` |
| Publish an article | Copy a block to the top of `data/posts.js` |
| Redirect an old address | `moved` in `next.config.mjs` |
| Block or allow an AI crawler | `app/robots.js` |

Menus, sitemap, breadcrumbs, structured data and `llms.txt` update themselves. Change the `updated` date only when the content really changes. If you change a page's address, add a redirect.

When prices change, update them in `data/products.js`, `data/services.js` (licence and cloud tables), `data/posts.js` (price guide and AMC article), `data/site.js` (home FAQs), and `lib/answerBank.js` and `lib/assistant.js` (Planet AI).
