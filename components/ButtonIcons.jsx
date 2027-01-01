// Small icons inside buttons and links. Kept apart from Icon.jsx so that browser code only loads these few.
import { ArrowRight, ChevronRight, Send, Mail, Phone, MapPin, CalendarCheck, LayoutGrid } from "lucide-react";

const b = { size: 18, strokeWidth: 2, "aria-hidden": true };
export const Go = () => <ArrowRight {...b} className="go" />;
export const Next = () => <ChevronRight {...b} className="go" />;
export const SendIcon = () => <Send {...b} className="fly" />;
export const MailIcon = () => <Mail {...b} />;
export const PhoneIcon = () => <Phone {...b} className="ring" />;
export const PinIcon = () => <MapPin {...b} />;
export const CalIcon = () => <CalendarCheck {...b} />;
export const GridIcon = () => <LayoutGrid {...b} />;
export const WaIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" /><path d="M9 8.6c.4 2.4 2.5 4.6 5.4 5.4l1.5-1.5-2-1-1 .8c-.8-.4-1.6-1.2-2-2l.8-1-1-2z" />
  </svg>
);
