// /robots.txt: lets search engines and AI search tools in, keeps them out of the chat API.
// To block an AI company, remove its name from the list and add { userAgent: "Name", disallow: "/" }.
import { SITE_URL } from "@/lib/seo";

const aiBots = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot",              // ChatGPT search, page visits, training
  "Claude-SearchBot", "Claude-User", "ClaudeBot",         // Claude search, page visits, training
  "PerplexityBot", "Perplexity-User",                     // Perplexity
  "Google-Extended",                                      // Gemini (Google Search and AI Mode use the normal Googlebot)
  "Applebot-Extended",                                    // Apple Intelligence
];

export default function robots() {
  const rule = { allow: "/", disallow: "/api/" };
  return { rules: [{ userAgent: "*", ...rule }, { userAgent: aiBots, ...rule }], sitemap: `${SITE_URL}/sitemap.xml` };
}
