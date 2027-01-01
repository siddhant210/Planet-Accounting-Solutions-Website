// Icons of the site (lucide.dev). <Icon for="/cloud" /> picks the icon of a page, <Icon for="Any feature title" /> picks one by its words.
import { Award, BadgeCheck, BookOpen, Building2, CarFront, CircleCheck, ClipboardCheck, ClipboardList, Cloud, CloudUpload, Code, DatabaseBackup, DatabaseZap, FileCheck, FileText, GitCompareArrows, GraduationCap, Handshake, Headset, IndianRupee, KeyRound, LockKeyhole, MapPin, MessageCircle, MessagesSquare, Package, Phone, Plug, Printer, Quote, Receipt, RefreshCw, ScanText, Server, Settings2, ShieldCheck, Smartphone, Truck, Users, Workflow, Wrench, Zap } from "lucide-react";

const pages = {
  tss: RefreshCw, cloud: Cloud, whatsapp: MessagesSquare, server: Server, tallydrive: CloudUpload, "docs-by-ira": ScanText, "tally-2fa": LockKeyhole, transport: Truck, society: Building2,
  "tallyprime-licence": KeyRound, "tally-implementation": ClipboardCheck, "tally-data-migration": DatabaseZap, "tally-training": GraduationCap, "tally-customization": Settings2, "tally-tdl-development": Code, "tally-integration": Plug, "tally-automation": Workflow, "custom-app-development": Smartphone, "tally-support": Headset, "tally-amc": ShieldCheck, "tally-data-recovery": DatabaseBackup, "tally-on-cloud": Cloud,
  "how-to-choose-tally-partner-india": Handshake, "tallyprime-price-guide": IndianRupee, "tallyprime-implementation-guide": ClipboardList, "tally-erp-9-to-tallyprime-migration": DatabaseZap, "tally-integration-guide": Plug, "tally-amc-vs-tss": GitCompareArrows, "tally-for-automobile-spare-parts": CarFront,
  services: Wrench, products: Package, blog: BookOpen, contact: Phone, about: Building2,
};
// First match wins
const words = [
  [/backup|recover|restor/i, DatabaseBackup], [/secur|password|\bpin\b|2fa|protect|encrypt|access control|\broles?\b|assurance/i, ShieldCheck], [/whatsapp|message|chat|reminder/i, MessagesSquare], [/gst|tax|e-invoic|e-way|\btds\b|invoice|bill|voucher/i, Receipt], [/price|cost|pay|bank|fee|rental|₹/i, IndianRupee],
  [/train|learn|staff|team|user|client|payroll|people/i, Users], [/migrat|data|sync|import|export/i, DatabaseZap], [/cloud|anywhere|remote/i, Cloud], [/print|layout|format/i, Printer], [/integrat|connect|\bapi\b|e-commerce|website|crm/i, Plug], [/customi|tdl|field|configur|set ?up|install/i, Settings2], [/upgrade|update|renew|release/i, RefreshCw],
  [/support|help|visit|phone/i, Headset], [/report|document|statement|record|contract/i, FileText], [/licen[cs]e|activation/i, KeyRound], [/fast|slow|speed|perform|automat/i, Zap], [/implement|project|plan|check|audit|review/i, ClipboardCheck], [/office|branch|location|area|business|compan/i, Building2], [/\bapps?\b|mobile/i, Smartphone], [/server|network|multi/i, Server], [/partner|advis/i, Handshake],
];

export const iconFor = (key = "") => {
  const slug = key.startsWith("/") ? key.split("/").pop().split("#")[0] : "";
  if (pages[slug]) return pages[slug];
  if (slug.startsWith("tally-partner")) return MapPin;
  return words.find(([test]) => test.test(key))?.[1] || CircleCheck;
};

export function Icon({ for: key, size = 22, tile = false, className = "" }) {
  const I = iconFor(key);
  const svg = <I size={size} strokeWidth={1.8} aria-hidden="true" />;
  return tile ? <span className={`ico ${className}`}>{svg}</span> : svg;
}

export const points = [BadgeCheck, Users, Award, IndianRupee];
export const numbers = [Users, FileCheck, Handshake];
export { Quote };
